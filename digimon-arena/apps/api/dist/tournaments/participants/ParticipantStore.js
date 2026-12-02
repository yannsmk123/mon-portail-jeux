import { appendTournamentEvent } from "#api/tournaments/audit/TournamentEventLog";
import { hasAccountCapability } from "@aegis/shared/account/hasAccountCapability";
import { isAccountRole } from "@aegis/shared/account/isAccountRole";
import { isBotStyle } from "@aegis/shared/bot/isBotStyle";
import { verifyTournamentPassword } from "#api/tournaments/access/verifyTournamentPassword";
import { voidCancelledTournamentGames } from "#api/tournaments/series/voidCancelledTournamentGames";
import { createHash, randomUUID } from "node:crypto";
import { validateCompetitiveDeck } from "./deckLegality.js";
// Statuses that occupy a slot. A dropped or disqualified entrant frees their seat, which is what
// lets a waiting player take it before the field is locked.
const OCCUPYING_STATUSES = ["registered", "checked_in", "active"];
// Which tournament statuses each phase accepts. The stored value may be either the legacy set
// ('registration' | 'in_progress' | 'finished') or the wider TournamentStatus the program moved
// to, so both spellings are listed rather than assumed. Anything not named here — a running,
// finished, cancelled or still-draft event — is refused.
const REGISTRATION_STATUSES = new Set(["registration"]);
const CHECK_IN_STATUSES = new Set(["registration", "check_in"]);
// Statuses that come strictly before check-in, so "not open yet" rather than "too late".
const PRE_CHECK_IN_STATUSES = new Set(["draft"]);
/**
 * `alreadyApplied` distinguishes "this call cancelled it" from "it was already cancelled". Both are
 * successes — the command is idempotent — but only the first has a change to audit, and a caller
 * that cannot tell them apart either writes a trail entry for nothing or, worse, treats a success
 * with no event as a bug. See {@link ParticipantStore.cancelTournament}.
 */
const CANCELLED = (reason, alreadyApplied = false, voidedRoomIds = []) => ({ status: "cancelled", reason, alreadyApplied, voidedRoomIds });
/** A schedule whose parts contradict each other; see {@link ParticipantStore.windowOrderError}. */
export class WindowOrderError extends Error {
}
/**
 * Serializes the mutations that contend for one tournament's capacity, so two requests handled by
 * the same process cannot both read "one slot left" before either writes.
 *
 * This is the in-process half of the guarantee. The cross-process half is the `FOR UPDATE` the
 * transactions take on the tournament row, which is what keeps two API containers honest against
 * one database. Both are needed: the row lock alone is what production relies on, and the seam is
 * what a test can actually observe, since pg-mem has no row locks at all.
 */
export function inProcessTournamentLock() {
    const tails = new Map();
    return async (tournamentId) => {
        const previous = tails.get(tournamentId) ?? Promise.resolve();
        let release;
        const held = new Promise((resolve) => {
            release = resolve;
        });
        const chain = previous.then(() => held);
        tails.set(tournamentId, chain);
        await previous;
        return () => {
            release();
            if (tails.get(tournamentId) === chain)
                tails.delete(tournamentId);
        };
    };
}
/**
 * Participants, check-in and the frozen competitive deck.
 *
 * The record a tournament is judged by is `deck_snapshot`: a copy of the saved deck's contents
 * taken when check-in closes. Editing the saved deck afterwards is a normal thing for a player to
 * do between events and must never reach back into a tournament already under way, so nothing
 * after the freeze reads `saved_decks` again.
 *
 * Shares the AccountStore's pool and migration run rather than opening its own.
 */
export class ParticipantStore {
    constructor(accounts, acquireLock = inProcessTournamentLock()) {
        this.accounts = accounts;
        this.acquireLock = acquireLock;
    }
    /** The shared connection pool, so a lifecycle caller can append its audit row without a second one. */
    get pool() {
        return this.accounts.pool;
    }
    async participants(tournamentId) {
        await this.accounts.ensureReady();
        const result = await this.accounts.pool.query(`SELECT ${COLUMNS} FROM tournament_participants WHERE tournament_id=$1 ORDER BY created_at, id`, [tournamentId]);
        return result.rows.map(toParticipant);
    }
    async setRoundStartMode(input) {
        return this.mutate(input.tournamentId, async (client) => {
            const row = (await client.query("SELECT status, round_start_mode FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!row || row.status === "finished" || row.status === "cancelled") {
                return false;
            }
            if (row.round_start_mode === input.mode) {
                return true;
            }
            await client.query("UPDATE tournaments SET round_start_mode=$1 WHERE id=$2", [input.mode, input.tournamentId]);
            await appendTournamentEvent(client, {
                tournamentId: input.tournamentId,
                actorKind: "organizer",
                actorId: input.accountId,
                command: "round_start_mode_changed",
                commandId: randomUUID(),
                reason: "Organizer changed the round start mode",
                reasonCode: "round_start_mode_changed",
                subjectKind: "tournament",
                subjectId: input.tournamentId,
                before: { mode: row.round_start_mode },
                after: { mode: input.mode },
                now: Date.now(),
            });
            return true;
        });
    }
    async getOwnDeck({ tournamentId, accountId }) {
        await this.accounts.ensureReady();
        const row = (await this.accounts.pool.query(`SELECT p.saved_deck_id,p.deck_snapshot,p.status participant_status,t.status,t.check_in_closes_at,d.name,d.main_deck,d.egg_deck,d.revision
        FROM tournament_participants p JOIN tournaments t ON t.id=p.tournament_id
        LEFT JOIN saved_decks d ON d.account_id=p.account_id AND d.id=p.saved_deck_id
        WHERE p.tournament_id=$1 AND p.account_id=$2`, [tournamentId, accountId])).rows[0];
        if (!row) {
            return null;
        }
        const snapshot = typeof row.deck_snapshot === "string"
            ? JSON.parse(row.deck_snapshot)
            : row.deck_snapshot;
        if (snapshot) {
            return {
                savedDeckId: row.saved_deck_id,
                locked: true,
                name: snapshot.name,
                mainDeck: snapshot.mainDeck,
                eggDeck: snapshot.eggDeck,
                revision: snapshot.revision,
            };
        }
        const locked = !CHECK_IN_STATUSES.has(row.status) ||
            (row.participant_status !== "registered" && row.participant_status !== "checked_in") ||
            (row.check_in_closes_at !== null && Date.now() > Number(row.check_in_closes_at));
        if (!row.name || !row.main_deck || !row.egg_deck || row.revision === null) {
            return {
                savedDeckId: row.saved_deck_id,
                available: false,
                locked,
                name: "",
                mainDeck: [],
                eggDeck: [],
                revision: 0,
            };
        }
        return {
            savedDeckId: row.saved_deck_id,
            locked,
            name: row.name,
            mainDeck: row.main_deck,
            eggDeck: row.egg_deck,
            revision: row.revision,
        };
    }
    async changeDeck(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const tournament = (await client.query("SELECT id, status, format, check_in_closes_at, allow_beta_cards FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!tournament) {
                return { ok: false, reason: "tournament_not_found" };
            }
            if (!CHECK_IN_STATUSES.has(tournament.status) ||
                (tournament.check_in_closes_at !== null && now > Number(tournament.check_in_closes_at))) {
                return { ok: false, reason: "check_in_closed" };
            }
            const participant = await this.lockParticipant(client, input.tournamentId, input.accountId);
            if (participant?.deckSnapshot) {
                return { ok: false, reason: "check_in_closed" };
            }
            if (!participant || (participant.status !== "registered" && participant.status !== "checked_in")) {
                return { ok: false, reason: "not_registered" };
            }
            const deck = await this.savedDeck(client, input.accountId, input.savedDeckId);
            if (!deck) {
                return { ok: false, reason: "deck_not_found" };
            }
            const legality = validateCompetitiveDeck(deck, await this.readBanlist(client, input.tournamentId), tournament.format, tournament.allow_beta_cards);
            if (!legality.legal) {
                return { ok: false, reason: "deck_illegal", violations: legality.violations };
            }
            await client.query("UPDATE tournament_participants SET saved_deck_id=$1 WHERE id=$2", [
                input.savedDeckId,
                participant.id,
            ]);
            return { ok: true, value: (await this.readParticipant(client, participant.id)) };
        });
    }
    async participantViews(tournamentId) {
        return (await this.participants(tournamentId)).map(toParticipantView);
    }
    async windows(tournamentId) {
        await this.accounts.ensureReady();
        const row = (await this.accounts.pool.query("SELECT registration_closes_at, check_in_opens_at, check_in_closes_at FROM tournaments WHERE id=$1", [tournamentId])).rows[0];
        return row && toWindows(row);
    }
    static windowOrderError(windows) {
        const { checkInOpensAt, checkInClosesAt } = windows;
        if (checkInOpensAt !== null && checkInClosesAt !== null && checkInOpensAt > checkInClosesAt)
            return "check_in_window_inverted";
        return undefined;
    }
    async setWindows(tournamentId, windows) {
        await this.accounts.ensureReady();
        const current = await this.windows(tournamentId);
        if (!current)
            return false;
        const next = { ...current, ...windows };
        const orderError = ParticipantStore.windowOrderError(next);
        if (orderError)
            throw new WindowOrderError(orderError);
        const updated = await this.accounts.pool.query("UPDATE tournaments SET registration_closes_at=$1, check_in_opens_at=$2, check_in_closes_at=$3 WHERE id=$4", [next.registrationClosesAt, next.checkInOpensAt, next.checkInClosesAt, tournamentId]);
        return updated.rowCount === 1;
    }
    /**
     * The banlist the tournament froze at creation. The column is owned by a parallel slice, so a
     * database that has not got it yet must read as "no restrictions" rather than failing
     * registration — but only for that one reason. Every other failure propagates: a connection
     * blip must not quietly run a competitive event with the banlist switched off.
     *
     * Absence is decided by asking the catalog first, not by letting the query fail, because inside
     * a transaction a failed statement poisons everything after it.
     */
    async banlistCards(tournamentId) {
        await this.accounts.ensureReady();
        return this.readBanlist(this.accounts.pool, tournamentId);
    }
    async readBanlist(db, tournamentId) {
        if (!(await hasBanlistColumn(db)))
            return [];
        try {
            const row = (await db.query("SELECT banlist_cards FROM tournaments WHERE id=$1", [tournamentId])).rows[0];
            const cards = typeof row?.banlist_cards === "string" ? JSON.parse(row.banlist_cards) : row?.banlist_cards;
            return cards ?? [];
        }
        catch (error) {
            // Only the column vanishing between the catalog probe and the read is tolerable here.
            if (!isUndefinedColumn(error))
                throw error;
            return [];
        }
    }
    async isOrganizer(tournamentId, accountId) {
        await this.accounts.ensureReady();
        const row = (await this.accounts.pool.query("SELECT created_by FROM tournaments WHERE id=$1", [
            tournamentId,
        ])).rows[0];
        return row?.created_by === accountId;
    }
    async canArbitrate(tournamentId, accountId) {
        if (await this.isOrganizer(tournamentId, accountId)) {
            return true;
        }
        const row = (await this.accounts.pool.query("SELECT a.roles FROM accounts a JOIN tournaments t ON t.id=$1 WHERE a.id=$2", [tournamentId, accountId])).rows[0];
        return (row !== undefined && hasAccountCapability({ roles: row.roles.filter(isAccountRole), capability: "canJudge" }));
    }
    async register(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const tournament = (await client.query("SELECT id, status, max_players, registration_closes_at, password_hash, format, allow_beta_cards FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!tournament)
                return { ok: false, reason: "tournament_not_found" };
            // Status and window are two independent ways for registration to be over. The status is the
            // one that always exists: a tournament whose field is already frozen has moved on whether or
            // not anybody set a closing time.
            if (!REGISTRATION_STATUSES.has(tournament.status))
                return { ok: false, reason: "registration_closed" };
            if (tournament.registration_closes_at !== null && now > Number(tournament.registration_closes_at))
                return { ok: false, reason: "registration_closed" };
            if (!(await verifyTournamentPassword({ password: input.password, passwordHash: tournament.password_hash }))) {
                return { ok: false, reason: "incorrect_password" };
            }
            const existing = await this.lockParticipant(client, input.tournamentId, input.accountId);
            // A disqualification is a ruling, not a withdrawal: re-entering under the same account would
            // undo it, so it is refused even while registration is open.
            if (existing?.status === "disqualified")
                return { ok: false, reason: "disqualified" };
            if (existing && existing.status !== "dropped")
                return { ok: false, reason: "already_registered" };
            const deck = await this.savedDeck(client, input.accountId, input.savedDeckId);
            if (!deck)
                return { ok: false, reason: "deck_not_found" };
            const legality = validateCompetitiveDeck(deck, await this.readBanlist(client, input.tournamentId), tournament.format, tournament.allow_beta_cards);
            if (!legality.legal)
                return { ok: false, reason: "deck_illegal", violations: legality.violations };
            if ((await this.occupiedSlots(client, input.tournamentId)) >= Number(tournament.max_players))
                return { ok: false, reason: "tournament_full" };
            const displayName = await this.displayName(client, input.accountId);
            const id = existing?.id ?? randomUUID();
            if (existing)
                await client.query("UPDATE tournament_participants SET status='registered', saved_deck_id=$1, dropped_at=NULL, checked_in_at=NULL, created_at=$2 WHERE id=$3", [input.savedDeckId, now, id]);
            else
                await client.query(`INSERT INTO tournament_participants
             (id, tournament_id, kind, account_id, display_name, status, saved_deck_id, created_at)
           VALUES ($1,$2,'human',$3,$4,'registered',$5,$6)`, [id, input.tournamentId, input.accountId, displayName, input.savedDeckId, now]);
            return { ok: true, value: (await this.readParticipant(client, id)) };
        });
    }
    async checkIn(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const tournament = (await client.query("SELECT id, status, max_players, check_in_opens_at, check_in_closes_at FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!tournament)
                return { ok: false, reason: "tournament_not_found" };
            if (!CHECK_IN_STATUSES.has(tournament.status))
                return {
                    ok: false,
                    reason: PRE_CHECK_IN_STATUSES.has(tournament.status) ? "check_in_not_open" : "check_in_closed",
                };
            if (tournament.check_in_opens_at !== null && now < Number(tournament.check_in_opens_at))
                return { ok: false, reason: "check_in_not_open" };
            if (tournament.check_in_closes_at !== null && now > Number(tournament.check_in_closes_at))
                return { ok: false, reason: "check_in_closed" };
            const existing = await this.lockParticipant(client, input.tournamentId, input.accountId);
            if (!existing)
                return { ok: false, reason: "not_registered" };
            if (existing.status === "dropped" || existing.status === "disqualified")
                return { ok: false, reason: "already_dropped" };
            if (existing.status !== "registered")
                return { ok: false, reason: "already_checked_in" };
            await client.query("UPDATE tournament_participants SET status='checked_in', checked_in_at=$1 WHERE id=$2", [
                now,
                existing.id,
            ]);
            return { ok: true, value: (await this.readParticipant(client, existing.id)) };
        });
    }
    async drop(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const existing = await this.lockParticipant(client, input.tournamentId, input.accountId);
            if (!existing)
                return { ok: false, reason: "not_registered" };
            if (existing.status === "dropped" || existing.status === "disqualified")
                return { ok: false, reason: "already_dropped" };
            await client.query("UPDATE tournament_participants SET status='dropped', dropped_at=$1 WHERE id=$2", [
                now,
                existing.id,
            ]);
            return { ok: true, value: (await this.readParticipant(client, existing.id)) };
        });
    }
    /**
     * Locks the field: everyone who checked in becomes `active` with their deck copied into
     * `deck_snapshot`, and everyone who did not becomes `dropped` as a no-show. A deck that has been
     * edited into an illegal state since registration is snapshotted anyway and the entrant is
     * `disqualified` — the record of what they actually brought is the evidence for that call, so it
     * is kept rather than discarded.
     *
     * Everything happens inside one transaction that opens by locking the tournament row: the
     * participant list, each entrant's saved deck and the banlist are all read under that lock, and
     * every write restates the status it expected to find. Reading any of it beforehand would let a
     * drop or a registration landing on another container in the gap either be undone — a dropped
     * player resurrected as `active` — or be missed, leaving a `registered` ghost in a field that is
     * supposed to be closed.
     */
    async closeCheckIn(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const tournament = (await client.query("SELECT id, status, check_in_opens_at, check_in_closes_at, format, allow_beta_cards FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!tournament)
                return { ok: false, reason: "tournament_not_found" };
            if (!CHECK_IN_STATUSES.has(tournament.status))
                return { ok: false, reason: "check_in_closed" };
            if (tournament.check_in_opens_at !== null && now < Number(tournament.check_in_opens_at))
                return { ok: false, reason: "check_in_not_open" };
            const banlist = await this.readBanlist(client, input.tournamentId);
            const pending = (await client.query(`SELECT ${COLUMNS} FROM tournament_participants
           WHERE tournament_id=$1 AND status IN ('registered','checked_in')
           ORDER BY created_at, id FOR UPDATE`, [input.tournamentId])).rows.map(toParticipant);
            const frozen = [];
            for (const participant of pending) {
                const updated = participant.status === "registered"
                    ? await this.dropNoShow(client, participant, now)
                    : await this.freezeDeck(client, participant, banlist, now, tournament.format, tournament.allow_beta_cards);
                if (updated)
                    frozen.push(updated);
            }
            return { ok: true, value: frozen };
        });
    }
    async dropNoShow(client, participant, now) {
        const updated = await client.query("UPDATE tournament_participants SET status='dropped', dropped_at=$1 WHERE id=$2 AND status='registered'", [now, participant.id]);
        return updated.rowCount === 1 ? this.readParticipant(client, participant.id) : undefined;
    }
    async freezeDeck(client, participant, banlist, now, format, allowBetaCards) {
        const deck = participant.accountId
            ? await this.savedDeck(client, participant.accountId, participant.savedDeckId)
            : undefined;
        if (!deck) {
            const updated = await client.query("UPDATE tournament_participants SET status='disqualified', dropped_at=$1 WHERE id=$2 AND status='checked_in'", [now, participant.id]);
            return updated.rowCount === 1 ? this.readParticipant(client, participant.id) : undefined;
        }
        const snapshot = {
            deckId: deck.id,
            name: deck.name,
            mainDeck: [...deck.mainDeck],
            eggDeck: [...deck.eggDeck],
            mainDeckArts: deck.mainDeckArts?.slice(),
            eggDeckArts: deck.eggDeckArts?.slice(),
            revision: deck.revision,
        };
        const legal = validateCompetitiveDeck(snapshot, banlist, format, allowBetaCards).legal;
        const updated = await client.query(`UPDATE tournament_participants
         SET status=$1, deck_snapshot=$2, deck_version=$3, dropped_at=$4
       WHERE id=$5 AND status='checked_in'`, [
            legal ? "active" : "disqualified",
            JSON.stringify(snapshot),
            deckVersion(snapshot),
            legal ? null : now,
            participant.id,
        ]);
        return updated.rowCount === 1 ? this.readParticipant(client, participant.id) : undefined;
    }
    /**
     * Ends a tournament that will not run, and records WHY in the audit trail.
     *
     * A cancelled event has to be a state anybody can read, not the absence of one: `status` is what
     * `register`, `checkIn` and `closeCheckIn` all gate on, and none of them lists `cancelled`, so
     * writing it here is what makes every one of those paths refuse afterwards. Leaving the
     * tournament in `registration` instead would let the next request re-enter it and, worse, let a
     * later close bot-fill an event that was cancelled precisely because it had too few people.
     *
     * Idempotent and one-way: an event already cancelled reports success and changes nothing, and one
     * already `finished` is never dragged backwards.
     */
    async cancelTournament(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const tournament = (await client.query("SELECT id, status FROM tournaments WHERE id=$1 FOR UPDATE", [input.tournamentId])).rows[0];
            if (!tournament)
                return { ok: false, reason: "tournament_not_found" };
            if (tournament.status === "cancelled")
                return { ok: true, value: CANCELLED(input.reason, true) };
            if (tournament.status === "finished")
                return { ok: false, reason: "check_in_closed" };
            await client.query("UPDATE tournaments SET status='cancelled' WHERE id=$1 AND status<>'finished'", [
                input.tournamentId,
            ]);
            // Nobody who registered is left holding a slot in an event that will not happen.
            await client.query("UPDATE tournament_participants SET status='dropped', dropped_at=$1 WHERE tournament_id=$2 AND status IN ('registered','checked_in','active')", [now, input.tournamentId]);
            const voidedRoomIds = await voidCancelledTournamentGames({ client, tournamentId: input.tournamentId, now });
            await input.audit?.(client, { status: tournament.status });
            return { ok: true, value: CANCELLED(input.reason, false, voidedRoomIds) };
        });
    }
    /**
     * Throws one entrant out of the event.
     *
     * The status is what enforces it everywhere else, which is why this is a one-line write and not a
     * subsystem: `register` refuses a `disqualified` account by name (see {@link register}), the Swiss
     * roster only reads entrants who are `active`, and the bracket's `activeParticipants` does the
     * same. A disqualification therefore excludes the player from every future pairing without any
     * pairing code learning the word.
     *
     * What it deliberately does NOT do is touch the result ledger. Rows already written are the record
     * of confrontations that really happened, and their opponents' tiebreakers depend on them; a DQ
     * removes a player from the future, never from the past. Resolving their open confrontation is the
     * arbitration layer's job, because only it knows what the opponent should be awarded.
     *
     * Idempotent: an entrant already disqualified is returned unchanged.
     */
    async disqualify(input) {
        const now = input.now ?? Date.now();
        return this.mutate(input.tournamentId, async (client) => {
            const row = (await client.query(`SELECT ${COLUMNS} FROM tournament_participants WHERE id=$1 AND tournament_id=$2 FOR UPDATE`, [input.participantId, input.tournamentId])).rows[0];
            if (!row)
                return { ok: false, reason: "not_registered" };
            const before = toParticipant(row);
            if (before.status === "disqualified")
                return { ok: true, value: { participant: before, alreadyApplied: true } };
            await client.query("UPDATE tournament_participants SET status='disqualified', dropped_at=$1 WHERE id=$2", [
                now,
                input.participantId,
            ]);
            const after = (await this.readParticipant(client, input.participantId));
            await input.audit?.(client, before, after);
            return { ok: true, value: { participant: after, alreadyApplied: false } };
        });
    }
    /** One tournament's mutations, serialized in this process and in one database transaction. */
    async mutate(tournamentId, work) {
        return this.withLock(tournamentId, () => this.transaction(work));
    }
    async withLock(tournamentId, work) {
        const release = await this.acquireLock(tournamentId);
        try {
            return await work();
        }
        finally {
            release();
        }
    }
    async transaction(work) {
        await this.accounts.ensureReady();
        const client = await this.accounts.pool.connect();
        try {
            await client.query("BEGIN");
            const result = await work(client);
            await client.query("COMMIT");
            return result;
        }
        catch (error) {
            await client.query("ROLLBACK").catch(() => undefined);
            throw error;
        }
        finally {
            client.release();
        }
    }
    async lockParticipant(client, tournamentId, accountId) {
        const row = (await client.query(`SELECT ${COLUMNS} FROM tournament_participants WHERE tournament_id=$1 AND account_id=$2 FOR UPDATE`, [tournamentId, accountId])).rows[0];
        return row && toParticipant(row);
    }
    async readParticipant(client, id) {
        const row = (await client.query(`SELECT ${COLUMNS} FROM tournament_participants WHERE id=$1`, [id]))
            .rows[0];
        return row && toParticipant(row);
    }
    async occupiedSlots(client, tournamentId) {
        const row = (await client.query(`SELECT COUNT(*) count FROM tournament_participants
         WHERE tournament_id=$1 AND status IN (${OCCUPYING_STATUSES.map((_, index) => `$${index + 2}`).join(",")})`, [tournamentId, ...OCCUPYING_STATUSES])).rows[0];
        return Number(row?.count ?? 0);
    }
    /**
     * Reads one saved deck through the caller's client, so a freeze can see it under the same lock
     * and transaction as the participant row it is about to write.
     */
    async savedDeck(client, accountId, savedDeckId) {
        if (!savedDeckId)
            return undefined;
        const row = (await client.query("SELECT id, name, main_deck, egg_deck, main_deck_arts, egg_deck_arts, revision, updated_at FROM saved_decks WHERE account_id=$1 AND id=$2", [accountId, savedDeckId])).rows[0];
        return (row && {
            id: row.id,
            name: row.name,
            mainDeck: row.main_deck,
            eggDeck: row.egg_deck,
            mainDeckArts: row.main_deck_arts,
            eggDeckArts: row.egg_deck_arts,
            revision: Number(row.revision),
            updatedAt: Number(row.updated_at),
        });
    }
    async displayName(client, accountId) {
        const row = (await client.query("SELECT display_name FROM accounts WHERE id=$1", [accountId])).rows[0];
        return row?.display_name ?? "Player";
    }
}
/**
 * A short, stable identity for the frozen deck: the saved-deck revision plus a hash of the exact
 * card lists. The revision says which edit of the deck this was; the hash says what was actually
 * in it, so two participants who registered the same 55 cards share a hash but not a revision, and
 * a deck edited and edited back has one revision per edit but the same hash throughout.
 */
function deckVersion(snapshot) {
    const digest = createHash("sha256")
        .update(JSON.stringify([[...snapshot.mainDeck].sort(), [...snapshot.eggDeck].sort()]))
        .digest("hex");
    return `r${snapshot.revision}-${digest.slice(0, 16)}`;
}
const COLUMNS = "id, tournament_id, kind, account_id, display_name, seed, status, saved_deck_id, deck_snapshot, deck_version, created_at, checked_in_at, dropped_at, bot_profile";
/**
 * Whether `tournaments.banlist_cards` exists yet. Asked of the catalog rather than discovered by a
 * failing SELECT, so the answer is safe to obtain inside a transaction. Deliberately not cached:
 * the column arrives by migration, which can land while this process is running.
 */
async function hasBanlistColumn(db) {
    const found = await db.query("SELECT 1 FROM information_schema.columns WHERE table_name='tournaments' AND column_name='banlist_cards'");
    return (found.rowCount ?? 0) > 0;
}
/** SQLSTATE 42703, `undefined_column`. */
function isUndefinedColumn(error) {
    return (typeof error === "object" && error !== null && "code" in error && error.code === "42703");
}
function toParticipant(row) {
    return {
        id: row.id,
        tournamentId: row.tournament_id,
        kind: row.kind,
        accountId: row.account_id,
        displayName: row.display_name,
        status: row.status,
        seed: row.seed === null ? null : Number(row.seed),
        savedDeckId: row.saved_deck_id,
        deckSnapshot: typeof row.deck_snapshot === "string" ? JSON.parse(row.deck_snapshot) : row.deck_snapshot,
        deckVersion: row.deck_version,
        createdAt: Number(row.created_at),
        checkedInAt: row.checked_in_at === null ? null : Number(row.checked_in_at),
        droppedAt: row.dropped_at === null ? null : Number(row.dropped_at),
        botStyle: isBotStyle(row.bot_profile) ? row.bot_profile : null,
    };
}
function toParticipantView(participant) {
    return {
        id: participant.id,
        kind: participant.kind,
        displayName: participant.displayName,
        status: participant.status,
        seed: participant.seed,
        // Null for bots. Lets the client join the account-keyed match rows to a participant.
        accountId: participant.accountId,
        botStyle: participant.botStyle,
    };
}
function toWindows(row) {
    return {
        registrationClosesAt: row.registration_closes_at === null ? null : Number(row.registration_closes_at),
        checkInOpensAt: row.check_in_opens_at === null ? null : Number(row.check_in_opens_at),
        checkInClosesAt: row.check_in_closes_at === null ? null : Number(row.check_in_closes_at),
    };
}
