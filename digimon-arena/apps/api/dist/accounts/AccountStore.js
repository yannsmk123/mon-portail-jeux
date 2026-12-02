import { TournamentRoundStartMode } from "@aegis/shared/tournaments/TournamentRoundStartMode";
import { getDeckStatsMatchLimit } from "@aegis/shared/decks/getDeckStatsMatchLimit";
import { grantTournamentTrophies } from "#api/achievements/grantTournamentTrophies";
import { isTournamentSpectatorPolicy } from "@aegis/shared/tournaments/isTournamentSpectatorPolicy";
import { TournamentSpectatorPolicy } from "@aegis/shared/tournaments/TournamentSpectatorPolicy";
import { TournamentCategory } from "@aegis/shared/tournaments/TournamentCategory";
import { isTournamentDeletable } from "#api/tournaments/lifecycle/isTournamentDeletable";
import { recordRankedResult } from "#api/ranked/recordRankedResult";
import { recordCompetitiveFacts } from "#api/ranked/recordCompetitiveFacts";
import { getDeckPerformanceRecords } from "#api/accounts/getDeckPerformanceRecords";
import { buildDeckCompositionSignature } from "#api/accounts/buildDeckCompositionSignature";
import { getDeckFeaturedCardId } from "#api/accounts/getDeckFeaturedCardId";
import { getStoredMatchOwnDeck } from "#api/accounts/getStoredMatchOwnDeck";
import { getDeckRecentResults } from "#api/accounts/getDeckRecentResults";
import { getDeckMatchWinRate } from "#api/accounts/getDeckMatchWinRate";
import { buildDeckCompositionKey } from "#api/accounts/buildDeckCompositionKey";
import { isAccountRole } from "@aegis/shared/account/isAccountRole";
import { hasAccountCapability } from "@aegis/shared/account/hasAccountCapability";
import { createHash, randomBytes, randomUUID } from "node:crypto";
import { INITIALS_AVATAR, isDigimonWorldAvatarId, MATCH_HISTORY_LIMIT, resolveCardArt } from "@aegis/shared";
import { Pool } from "pg";
import { migrations } from "../db/migrations/index.js";
import { runMigrations } from "../db/migrator.js";
export const LEGACY_TOURNAMENT_PROGRAM = {
    structure: "single_elimination",
    bestOf: 1,
    topCutEnabled: false,
    allowBots: false,
    randomBotStyles: false,
    rules: null,
    banlistPolicy: { mode: "none" },
    banlistCards: [],
};
export const MAX_SAVED_DECKS = 100;
export class DeckLimitError extends Error {
}
export class DisplayNameTakenError extends Error {
}
export class InvalidDisplayNameError extends Error {
}
const SESSION_LIFETIME_MS = 2_592_000_000;
const SESSION_RENEWAL_INTERVAL_MS = 86_400_000;
const MAGIC_LINK_SHORT_WINDOW_MS = 900_000;
const MAGIC_LINK_DAY_WINDOW_MS = 86_400_000;
export const ROOM_TICKET_LIFETIME_MS = 60_000;
export const ROOM_TICKET_RETENTION_MS = 24 * 60 * 60 * 1000;
const ROOM_TICKET_CLEANUP_INTERVAL_MS = 60 * 60 * 1000;
const ROOM_TICKET_CLEANUP_BATCH = 5_000;
export class AccountStore {
    constructor(input = process.env.DATABASE_URL ?? {}) {
        this.lastMagicLinkCleanup = 0;
        this.lastRoomTicketCleanup = 0;
        this.pool =
            typeof input === "object" && "connect" in input && "query" in input
                ? input
                : new Pool(typeof input === "string" ? { connectionString: input } : input);
    }
    async close() {
        await this.pool.end();
    }
    async healthCheck() {
        await this.pool.query("SELECT 1");
        return true;
    }
    // Discards the cached promise on failure so a transient error (database still starting, lock
    // contention, dropped connection) is retried by the next caller instead of poisoning the store
    // for the lifetime of the process.
    ensureReady() {
        this.ready ??= runMigrations(this.pool, migrations)
            .then(() => undefined)
            .catch((error) => {
            this.ready = undefined;
            throw error;
        });
        return this.ready;
    }
    async transaction(work) {
        await this.ensureReady();
        const client = await this.pool.connect();
        try {
            await client.query("BEGIN");
            const result = await work(client);
            await client.query("COMMIT");
            return result;
        }
        catch (error) {
            await client.query("ROLLBACK");
            throw error;
        }
        finally {
            client.release();
        }
    }
    async accountForIdentity(provider, subject, displayName, avatarUrl = null) {
        const normalized = provider === "email" ? subject.trim().toLowerCase() : subject;
        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                return await this.transaction(async (client) => {
                    const existing = await client.query("SELECT a.id, a.display_name, a.avatar_url, a.avatar_id, a.avatar_image_version, a.roles FROM accounts a JOIN login_identities i ON i.account_id=a.id WHERE i.provider=$1 AND i.subject=$2", [provider, normalized]);
                    const row = existing.rows[0];
                    if (row) {
                        // Discord avatar URLs embed a hash that changes with every upload, so refresh it on each login.
                        if (provider !== "discord")
                            return toAccount(row);
                        await client.query("UPDATE accounts SET avatar_url=$1, avatar_checked_at=$2 WHERE id=$3", [
                            avatarUrl,
                            Date.now(),
                            row.id,
                        ]);
                        return toAccount({ ...row, avatar_url: avatarUrl });
                    }
                    const account = {
                        id: randomUUID(),
                        displayName: await this.uniqueName(client, displayName),
                        avatarUrl,
                        avatarId: null,
                        avatarSource: avatarUrl ? "discord" : "initials",
                        avatarImageVersion: null,
                        roles: [],
                        isAdmin: false,
                    };
                    const now = Date.now();
                    await client.query("INSERT INTO accounts (id, display_name, avatar_url, avatar_checked_at, created_at) VALUES ($1,$2,$3,$4,$5)", [account.id, account.displayName, account.avatarUrl, provider === "discord" ? now : null, now]);
                    await client.query("INSERT INTO login_identities (provider, subject, account_id) VALUES ($1,$2,$3)", [
                        provider,
                        normalized,
                        account.id,
                    ]);
                    return account;
                });
            }
            catch (error) {
                if (!isUniqueViolation(error) || attempt === 2)
                    throw error;
            }
        }
        throw new Error("could not allocate account identity");
    }
    async issueSession(account) {
        await this.ensureReady();
        const id = randomBytes(32).toString("base64url");
        const expiresAt = Date.now() + SESSION_LIFETIME_MS;
        await this.pool.query("INSERT INTO sessions (id, account_id, expires_at) VALUES ($1,$2,$3)", [
            id,
            account.id,
            expiresAt,
        ]);
        return { id, account, expiresAt };
    }
    async session(id) {
        if (!id)
            return undefined;
        await this.ensureReady();
        const result = await this.pool.query("SELECT s.id session_id, s.expires_at, a.id, a.display_name, a.avatar_url, a.avatar_id, a.avatar_image_version, a.roles FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.id=$1 AND s.revoked_at IS NULL AND s.expires_at>$2", [id, Date.now()]);
        const row = result.rows[0];
        return row ? { id: row.session_id, expiresAt: Number(row.expires_at), account: toAccount(row) } : undefined;
    }
    /**
     * Claims Discord accounts whose avatar was never checked or was last checked before `staleBefore`.
     * Each claim stamps `avatar_checked_at` first, so concurrent API replicas never fetch the same account.
     */
    async claimDiscordAvatarChecks({ staleBefore, limit, accountId, }) {
        await this.ensureReady();
        const candidates = await this.pool.query(`SELECT a.id, i.subject, a.avatar_checked_at FROM accounts a JOIN login_identities i ON i.account_id=a.id
       WHERE i.provider='discord' AND (a.avatar_checked_at IS NULL OR a.avatar_checked_at<$1)${accountId ? " AND a.id=$3" : ""}
       ORDER BY a.created_at LIMIT $2`, accountId ? [staleBefore, limit, accountId] : [staleBefore, limit]);
        const claims = [];
        for (const candidate of candidates.rows) {
            const claimed = await this.pool.query("UPDATE accounts SET avatar_checked_at=$1 WHERE id=$2 AND (avatar_checked_at IS NULL OR avatar_checked_at<$3) RETURNING id", [Date.now(), candidate.id, staleBefore]);
            if (claimed.rowCount)
                claims.push({
                    accountId: candidate.id,
                    discordUserId: candidate.subject,
                    previousCheckedAt: candidate.avatar_checked_at === null ? null : Number(candidate.avatar_checked_at),
                });
        }
        return claims;
    }
    async discordUserId(accountId) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT subject FROM login_identities WHERE provider='discord' AND account_id=$1", [accountId]);
        return result.rows[0]?.subject;
    }
    async releaseDiscordAvatarCheck(check) {
        await this.ensureReady();
        await this.pool.query("UPDATE accounts SET avatar_checked_at=$1 WHERE id=$2", [
            check.previousCheckedAt,
            check.accountId,
        ]);
    }
    async setAvatarUrl(accountId, avatarUrl) {
        await this.ensureReady();
        await this.pool.query("UPDATE accounts SET avatar_url=$1 WHERE id=$2", [avatarUrl, accountId]);
    }
    async renewSession(session) {
        const now = Date.now();
        if (session.expiresAt - now > SESSION_LIFETIME_MS - SESSION_RENEWAL_INTERVAL_MS)
            return undefined;
        const expiresAt = now + SESSION_LIFETIME_MS;
        const result = await this.pool.query("UPDATE sessions SET expires_at=$1 WHERE id=$2 AND revoked_at IS NULL AND expires_at>$3", [expiresAt, session.id, now]);
        return result.rowCount ? { ...session, expiresAt } : undefined;
    }
    async revokeSession(id) {
        if (id) {
            await this.ensureReady();
            await this.pool.query("UPDATE sessions SET revoked_at=$1 WHERE id=$2", [Date.now(), id]);
        }
    }
    async createRoomTicket(accountId, tournamentMatchId = null) {
        await this.ensureReady();
        const now = Date.now();
        if (now - this.lastRoomTicketCleanup >= ROOM_TICKET_CLEANUP_INTERVAL_MS) {
            this.lastRoomTicketCleanup = now;
            await removeExpiredRoomTickets(this.pool, now - ROOM_TICKET_RETENTION_MS);
        }
        const token = randomBytes(32).toString("base64url");
        await this.pool.query("INSERT INTO room_tickets (token_hash, account_id, tournament_match_id, expires_at) VALUES ($1,$2,$3,$4)", [hash(token), accountId, tournamentMatchId, now + ROOM_TICKET_LIFETIME_MS]);
        return token;
    }
    async createTournamentMatchTicket(accountId, tournamentId, matchId) {
        const tournament = await this.tournament(tournamentId);
        if (!tournament || tournament.status === "cancelled" || tournament.status === "finished") {
            return undefined;
        }
        const match = (await this.tournamentMatches(tournamentId)).find((item) => item.id === matchId);
        if (!match || match.status !== "pending" || ![match.player0AccountId, match.player1AccountId].includes(accountId))
            return undefined;
        if ((await this.pool.query("SELECT 1 FROM tournament_phases WHERE tournament_id=$1 LIMIT 1", [tournamentId])).rowCount) {
            return undefined;
        }
        return this.createRoomTicket(accountId, matchId);
    }
    async getRoomTicketAccountId(token) {
        if (typeof token !== "string" || !token || token.length > 256) {
            return undefined;
        }
        await this.ensureReady();
        const result = await this.pool.query("SELECT account_id FROM room_tickets WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>$2 AND tournament_match_id IS NULL", [hash(token), Date.now()]);
        return result.rows[0]?.account_id;
    }
    async consumeRoomTicket(token) {
        if (!token)
            return undefined;
        return this.transaction(async (client) => {
            const now = Date.now();
            const ticket = (await client.query("SELECT account_id,tournament_match_id FROM room_tickets WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>$2 FOR UPDATE", [hash(token), now])).rows[0];
            if (!ticket)
                return undefined;
            await client.query("UPDATE room_tickets SET consumed_at=$1 WHERE token_hash=$2", [now, hash(token)]);
            const row = (await client.query("SELECT id,display_name,avatar_url,avatar_id,avatar_image_version,roles FROM accounts WHERE id=$1", [ticket.account_id])).rows[0];
            return row ? { account: toAccount(row), tournamentMatchId: ticket.tournament_match_id } : undefined;
        });
    }
    async account(accountId) {
        await this.ensureReady();
        const row = (await this.pool.query("SELECT id,display_name,avatar_url,avatar_id,avatar_image_version,roles FROM accounts WHERE id=$1", [accountId])).rows[0];
        return row ? toAccount(row) : undefined;
    }
    async updateAvatar(accountId, avatarId) {
        await this.ensureReady();
        const row = (await this.pool.query("UPDATE accounts SET avatar_id=$1,avatar_image=NULL,avatar_image_type=NULL,avatar_image_version=NULL WHERE id=$2 RETURNING id,display_name,avatar_url,avatar_id,avatar_image_version,roles", [avatarId, accountId])).rows[0];
        return row ? toAccount(row) : undefined;
    }
    /**
     * Stores bytes that already passed `inspectAvatarImage`. The uploaded picture wins over a preset,
     * and the version bump retires every cached URL in one step.
     */
    async setAvatarImage(accountId, image) {
        await this.ensureReady();
        const row = (await this.pool.query(`UPDATE accounts SET avatar_image=$1,avatar_image_type=$2,
           avatar_image_version=COALESCE(avatar_image_version,0)+1,avatar_id=NULL
         WHERE id=$3
         RETURNING id,display_name,avatar_url,avatar_id,avatar_image_version,roles`, [image.bytes, image.contentType, accountId])).rows[0];
        return row ? toAccount(row) : undefined;
    }
    async clearAvatarImage(accountId) {
        await this.ensureReady();
        const row = (await this.pool.query(`UPDATE accounts SET avatar_image=NULL,avatar_image_type=NULL,avatar_image_version=NULL
         WHERE id=$1
         RETURNING id,display_name,avatar_url,avatar_id,avatar_image_version,roles`, [accountId])).rows[0];
        return row ? toAccount(row) : undefined;
    }
    /** The public bytes of an uploaded picture, for the route that serves it. */
    async avatarImage(accountId) {
        await this.ensureReady();
        const row = (await this.pool.query("SELECT avatar_image,avatar_image_type,avatar_image_version FROM accounts WHERE id=$1", [accountId])).rows[0];
        if (!row?.avatar_image || !row.avatar_image_type || row.avatar_image_version == null)
            return undefined;
        return { bytes: row.avatar_image, contentType: row.avatar_image_type, version: Number(row.avatar_image_version) };
    }
    async preferences(accountId) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT preferences FROM accounts WHERE id=$1", [accountId]);
        return result.rows[0]?.preferences ?? {};
    }
    /** Merges `changes` into the stored preferences, so a device only overwrites the keys it sends. */
    async updatePreferences(accountId, changes) {
        return this.transaction(async (client) => {
            const current = (await client.query("SELECT preferences FROM accounts WHERE id=$1 FOR UPDATE", [accountId])).rows[0];
            if (!current)
                return {};
            const preferences = { ...current.preferences, ...changes };
            await client.query("UPDATE accounts SET preferences=$1 WHERE id=$2", [JSON.stringify(preferences), accountId]);
            return preferences;
        });
    }
    async updateDisplayName(accountId, input) {
        return this.updateProfile(accountId, { displayName: input });
    }
    /** Identity changes and registration names commit together, including avatar selection. */
    async updateProfile(accountId, changes) {
        return this.transaction(async (client) => {
            const current = (await client.query("SELECT id,display_name,avatar_url,avatar_id,avatar_image_version,roles FROM accounts WHERE id=$1 FOR UPDATE", [accountId])).rows[0];
            if (!current)
                return undefined;
            const displayName = changes.displayName === current.display_name ? current.display_name : normalizeDisplayName(changes.displayName);
            try {
                const updated = (await client.query(changes.avatarId === undefined
                    ? "UPDATE accounts SET display_name=$1 WHERE id=$2 RETURNING id,display_name,avatar_url,avatar_id,avatar_image_version,roles"
                    : "UPDATE accounts SET display_name=$1,avatar_id=$3 WHERE id=$2 RETURNING id,display_name,avatar_url,avatar_id,avatar_image_version,roles", changes.avatarId === undefined ? [displayName, accountId] : [displayName, accountId, changes.avatarId])).rows[0];
                await client.query("UPDATE tournament_participants SET display_name=$1 WHERE account_id=$2 AND tournament_id IN (SELECT id FROM tournaments WHERE status='registration')", [displayName, accountId]);
                return updated ? toAccount(updated) : undefined;
            }
            catch (error) {
                if (isUniqueViolation(error))
                    throw new DisplayNameTakenError("display name is already taken");
                throw error;
            }
        });
    }
    async allowMagicLinkRequest({ ip, email, now = Date.now(), }) {
        await this.ensureReady();
        if (now - this.lastMagicLinkCleanup >= 60_000) {
            this.lastMagicLinkCleanup = now;
            await this.pool.query("DELETE FROM magic_links WHERE expires_at <= $1", [now]);
            await this.pool.query("DELETE FROM magic_link_request_limits WHERE window_started_at <= $1", [
                now - MAGIC_LINK_DAY_WINDOW_MS,
            ]);
        }
        const recipient = email.trim().toLowerCase();
        for (const [key, capacity, windowMs] of [
            [`ip:${ip}`, 10, MAGIC_LINK_SHORT_WINDOW_MS],
            [`email:${recipient}`, 3, MAGIC_LINK_SHORT_WINDOW_MS],
            [`ip-day:${ip}`, 20, MAGIC_LINK_DAY_WINDOW_MS],
            [`email-day:${recipient}`, 5, MAGIC_LINK_DAY_WINDOW_MS],
        ]) {
            const keyHash = hash(key);
            await this.pool.query("INSERT INTO magic_link_request_limits (key_hash, window_started_at, attempts) VALUES ($1,$2,0) ON CONFLICT (key_hash) DO NOTHING", [keyHash, now]);
            const result = await this.pool.query(`UPDATE magic_link_request_limits SET
           attempts=CASE WHEN window_started_at <= $2 THEN 1 ELSE attempts+1 END,
           window_started_at=CASE WHEN window_started_at <= $2 THEN $3 ELSE window_started_at END
         WHERE key_hash=$1 AND (window_started_at <= $2 OR attempts < $4)
         RETURNING key_hash`, [keyHash, now - windowMs, now, capacity]);
            if (!result.rowCount)
                return false;
        }
        return true;
    }
    async createMagicLink(email) {
        await this.ensureReady();
        const token = randomBytes(32).toString("base64url");
        const expiresAt = Date.now() + 900_000;
        await this.pool.query("INSERT INTO magic_links (token_hash,email,expires_at) VALUES ($1,$2,$3)", [
            hash(token),
            email.trim().toLowerCase(),
            expiresAt,
        ]);
        return { token, expiresAt };
    }
    // The conditional UPDATE takes the row lock, so concurrent sends never push `sent` past `limit`.
    async reserveEmail(provider, day, limit) {
        await this.ensureReady();
        await this.pool.query("INSERT INTO email_daily_usage (provider, day, sent) VALUES ($1,$2,0) ON CONFLICT (provider, day) DO NOTHING", [provider, day]);
        const result = await this.pool.query("UPDATE email_daily_usage SET sent=sent+1 WHERE provider=$1 AND day=$2 AND sent<$3 RETURNING sent", [provider, day, limit]);
        return (result.rowCount ?? 0) > 0;
    }
    async exhaustEmail(provider, day, limit) {
        await this.ensureReady();
        await this.pool.query("UPDATE email_daily_usage SET sent=$3 WHERE provider=$1 AND day=$2 AND sent<$3", [
            provider,
            day,
            limit,
        ]);
    }
    async magicLinkIsLive(token) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT 1 FROM magic_links WHERE token_hash=$1 AND consumed_at IS NULL AND expires_at>$2", [hash(token), Date.now()]);
        return (result.rowCount ?? 0) > 0;
    }
    async consumeMagicLink(token) {
        const email = await this.transaction(async (client) => (await client.query("UPDATE magic_links SET consumed_at=$1 WHERE token_hash=$2 AND consumed_at IS NULL AND expires_at>$1 RETURNING email", [Date.now(), hash(token)])).rows[0]?.email);
        return email ? this.accountForIdentity("email", email, email.split("@")[0] ?? "Player") : undefined;
    }
    async decks(accountId) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT id,name,main_deck,egg_deck,main_deck_arts,egg_deck_arts,cover_card_id,sleeve_id,egg_sleeve_id,format,revision,updated_at FROM saved_decks WHERE account_id=$1 ORDER BY updated_at DESC", [accountId]);
        return result.rows.map((row) => ({
            id: row.id,
            name: row.name,
            mainDeck: row.main_deck,
            eggDeck: row.egg_deck,
            mainDeckArts: row.main_deck_arts,
            eggDeckArts: row.egg_deck_arts,
            coverCardId: row.cover_card_id ?? undefined,
            sleeveId: row.sleeve_id ?? undefined,
            eggSleeveId: row.egg_sleeve_id ?? undefined,
            format: row.format,
            revision: row.revision,
            updatedAt: Number(row.updated_at),
        }));
    }
    async saveDeck(accountId, input) {
        const mainDeckArts = input.mainDeck.map((cardId, index) => resolveCardArt(cardId, input.mainDeckArts?.[index]).artId);
        const eggDeckArts = input.eggDeck.map((cardId, index) => resolveCardArt(cardId, input.eggDeckArts?.[index]).artId);
        const coverCardId = input.coverCardId && [...input.mainDeck, ...input.eggDeck].includes(input.coverCardId)
            ? input.coverCardId
            : undefined;
        return this.transaction(async (client) => {
            await client.query("SELECT 1 FROM accounts WHERE id=$1 FOR UPDATE", [accountId]);
            const id = input.id ?? randomUUID();
            const current = await client.query("SELECT revision,main_deck,egg_deck,format FROM saved_decks WHERE account_id=$1 AND id=$2 FOR UPDATE", [accountId, id]);
            const revision = (current.rows[0]?.revision ?? 0) + 1;
            const updatedAt = Date.now();
            if (current.rows[0])
                await client.query("UPDATE saved_decks SET name=$1,main_deck=$2,egg_deck=$3,revision=$4,updated_at=$5,main_deck_arts=$8,egg_deck_arts=$9,cover_card_id=$10,sleeve_id=$11,egg_sleeve_id=$12,format=$13 WHERE account_id=$6 AND id=$7", [
                    input.name,
                    JSON.stringify(input.mainDeck),
                    JSON.stringify(input.eggDeck),
                    revision,
                    updatedAt,
                    accountId,
                    id,
                    JSON.stringify(mainDeckArts),
                    JSON.stringify(eggDeckArts),
                    coverCardId ?? null,
                    input.sleeveId ?? null,
                    input.eggSleeveId ?? null,
                    input.format ?? "standard",
                ]);
            else {
                const count = await client.query("SELECT COUNT(*) count FROM saved_decks WHERE account_id=$1", [accountId]);
                if (Number(count.rows[0]?.count) >= MAX_SAVED_DECKS)
                    throw new DeckLimitError(`accounts may save at most ${MAX_SAVED_DECKS} decks`);
                await client.query("INSERT INTO saved_decks (id,account_id,name,main_deck,egg_deck,revision,updated_at,main_deck_arts,egg_deck_arts,cover_card_id,sleeve_id,egg_sleeve_id,format) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)", [
                    id,
                    accountId,
                    input.name,
                    JSON.stringify(input.mainDeck),
                    JSON.stringify(input.eggDeck),
                    revision,
                    updatedAt,
                    JSON.stringify(mainDeckArts),
                    JSON.stringify(eggDeckArts),
                    coverCardId ?? null,
                    input.sleeveId ?? null,
                    input.eggSleeveId ?? null,
                    input.format ?? "standard",
                ]);
            }
            const previous = current.rows[0];
            if (!previous ||
                buildDeckCompositionKey({
                    mainDeck: previous.main_deck,
                    eggDeck: previous.egg_deck,
                    format: previous.format,
                }) !== buildDeckCompositionKey(input)) {
                await client.query("UPDATE saved_decks SET cards_changed_at=$3 WHERE account_id=$1 AND id=$2", [
                    accountId,
                    id,
                    updatedAt,
                ]);
            }
            return {
                id,
                name: input.name,
                mainDeck: input.mainDeck,
                eggDeck: input.eggDeck,
                mainDeckArts,
                eggDeckArts,
                coverCardId,
                sleeveId: input.sleeveId,
                eggSleeveId: input.eggSleeveId,
                format: input.format ?? "standard",
                revision,
                updatedAt,
            };
        });
    }
    async deleteDeck(accountId, id) {
        return this.transaction(async (client) => {
            const deleted = await client.query("DELETE FROM saved_decks WHERE account_id=$1 AND id=$2", [accountId, id]);
            await client.query("DELETE FROM deck_matchup_results WHERE account_id=$1 AND deck_id=$2", [accountId, id]);
            // The owner manages a public deck from its saved deck, so a public copy cannot outlive it.
            await client.query("UPDATE public_decks SET status='unpublished' WHERE account_id=$1 AND source_deck_id=$2 AND status='public'", [accountId, id]);
            return deleted.rowCount === 1;
        });
    }
    /**
     * Records one authoritative result and the stats that follow from it.
     *
     * A bot opponent is written as the human in seat 0 and a NULL seat 1, flagged `opponentKind:
     * "bot"`. Those rows are history, not competitive record: `player_stats` is deliberately left
     * untouched for them, so a bot win never lands in a ranked or tournament counter. The flag is
     * what lets a reader tell "no bot matches" apart from "bot matches excluded".
     */
    async recordMatch(input, queryable) {
        const work = async (client) => {
            if ((await client.query("SELECT 1 FROM match_records WHERE room_id=$1", [input.roomId])).rowCount)
                return false;
            const matchId = randomUUID();
            const opponentKind = input.opponentKind ?? "human";
            const outcome = input.outcome ?? seatOutcome(input.playerAccountIds, input.winnerAccountId);
            const winnerAccountId = input.winnerAccountId ?? (outcome === "draw" ? null : input.playerAccountIds[outcome === "player0" ? 0 : 1]);
            const finishedAt = Date.now();
            const inserted = await client.query("INSERT INTO match_records (id,room_id,mode,player0_account_id,player1_account_id,winner_account_id,reason,finished_at,opponent_kind,outcome,opponent_display_name) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) ON CONFLICT (room_id) DO NOTHING RETURNING id", [
                matchId,
                input.roomId,
                input.mode,
                input.playerAccountIds[0],
                input.playerAccountIds[1],
                winnerAccountId,
                input.reason,
                finishedAt,
                opponentKind,
                outcome,
                input.opponentDisplayName ?? null,
            ]);
            if (!inserted.rows[0])
                return false;
            const names = new Map((await client.query("SELECT id,display_name FROM accounts WHERE id=$1 OR id=$2", [input.playerAccountIds[0], input.playerAccountIds[1] ?? input.playerAccountIds[0]])).rows.map((row) => [row.id, row.display_name]));
            for (const [seat, accountId] of input.playerAccountIds.entries()) {
                if (!accountId)
                    continue;
                const opponentId = input.playerAccountIds[seat === 0 ? 1 : 0];
                await addToHistory(client, accountId, input.roomId, {
                    id: matchId,
                    opponentDeck: input.deckSnapshots?.[seat === 0 ? 1 : 0]
                        ? structuredClone(input.deckSnapshots[seat === 0 ? 1 : 0])
                        : undefined,
                    opponentDeckOwnerAccountId: opponentId ?? undefined,
                    ownDeck: input.deckSnapshots?.[seat] ? structuredClone(input.deckSnapshots[seat]) : undefined,
                    ownDeckId: input.deckSnapshots?.[seat]?.deckId,
                    ownDeckKey: input.deckSnapshots?.[seat] ? buildDeckCompositionKey(input.deckSnapshots[seat]) : undefined,
                    ownDeckName: input.deckSnapshots?.[seat]?.deckName,
                    mode: input.mode,
                    opponentName: (opponentId && names.get(opponentId)) || input.opponentDisplayName || "Bot",
                    opponentKind,
                    result: resultFor({ outcome, winner_account_id: winnerAccountId, player0_account_id: input.playerAccountIds[0] }, accountId),
                    reason: input.reason,
                    finishedAt,
                });
            }
            const rated = opponentKind === "human" ? input.playerAccountIds.filter((id) => id !== null) : [];
            for (const accountId of rated)
                await client.query("INSERT INTO player_stats (account_id) VALUES ($1) ON CONFLICT DO NOTHING", [accountId]);
            for (const accountId of rated) {
                const result = outcome === "draw" ? "draws" : accountId === winnerAccountId ? "wins" : "losses";
                await client.query(`UPDATE player_stats SET ${input.mode}_${result}=${input.mode}_${result}+1 WHERE account_id=$1`, [accountId]);
            }
            for (const [index, deck] of (input.deckSnapshots ?? []).entries()) {
                const accountId = input.playerAccountIds[index];
                if (!accountId)
                    continue;
                const result = outcome === "draw" ? "draw" : accountId === winnerAccountId ? "win" : "loss";
                await client.query("INSERT INTO match_deck_snapshots (match_id,account_id,snapshot_id,deck_id,deck_name,main_deck,egg_deck,result) VALUES ($1,$2,$3,$4,$5,$6,$7,$8)", [
                    matchId,
                    accountId,
                    hash(JSON.stringify([deck.mainDeck, deck.eggDeck])),
                    deck.deckId,
                    deck.deckName,
                    JSON.stringify(deck.mainDeck),
                    JSON.stringify(deck.eggDeck),
                    result,
                ]);
            }
            if (input.rankedPairId) {
                await recordRankedResult({
                    db: client,
                    pairId: input.rankedPairId,
                    roomId: input.roomId,
                    matchId,
                    matchLogId: input.matchLogId,
                    winnerAccountId,
                });
            }
            if (input.format && input.deckSnapshots && opponentKind === "human" && input.playerAccountIds[1]) {
                await recordCompetitiveFacts({
                    db: client,
                    matchId,
                    roomId: input.roomId,
                    origin: input.mode,
                    format: input.format,
                    accountIds: [input.playerAccountIds[0], input.playerAccountIds[1]],
                    decks: input.deckSnapshots,
                    winnerAccountId,
                    finishedAt,
                });
            }
            return true;
        };
        return queryable ? work(queryable) : this.transaction(work);
    }
    async recordRankedDodge(roomId, accountId) {
        return this.transaction(async (client) => {
            if ((await client.query("SELECT 1 FROM ranked_dodge_records WHERE room_id=$1 AND account_id=$2", [
                roomId,
                accountId,
            ])).rowCount)
                return false;
            const inserted = await client.query("INSERT INTO ranked_dodge_records (room_id,account_id,created_at) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING room_id", [roomId, accountId, Date.now()]);
            if (!inserted.rows[0])
                return false;
            await client.query("INSERT INTO player_stats (account_id,ranked_dodges) VALUES ($1,1) ON CONFLICT (account_id) DO UPDATE SET ranked_dodges=player_stats.ranked_dodges+1", [accountId]);
            return true;
        });
    }
    /**
     * The room's view of a finished game. It names the replay recording, so it replaces the entry
     * `recordMatch` may have written for the same room first; a second report from the room changes nothing.
     */
    async recordRecentMatch(accountId, roomId, record) {
        await this.transaction(async (client) => {
            const owner = await client.query("SELECT id FROM accounts WHERE id=$1 FOR UPDATE", [accountId]);
            if (!owner.rowCount)
                return;
            await addToHistory(client, accountId, roomId, record);
            await client.query("UPDATE account_recent_matches SET match_id=$3,finished_at=$4,record=$5 WHERE account_id=$1 AND room_id=$2 AND match_id IN (SELECT id::text FROM match_records WHERE room_id=$2)", [accountId, roomId, record.id, record.finishedAt, JSON.stringify(record)]);
        });
    }
    /** One numbered page of the kept history, newest first, and how many matches the filter selects. */
    async matchHistory(accountId, { page, limit, ...filter }) {
        await this.ensureReady();
        const params = [accountId];
        const conditions = ["account_id=$1"];
        if (filter.deckId) {
            conditions.push(`record->>'ownDeckId'=$${params.push(filter.deckId)}`);
        }
        if (filter.mode)
            conditions.push(`record->>'mode'=$${params.push(filter.mode)}`);
        // A backslash is Postgres's default LIKE escape, so the player's text matches literally.
        if (filter.opponent)
            conditions.push(`record->>'opponentName' ILIKE $${params.push(`%${filter.opponent.replace(/[\\%_]/g, "\\$&")}%`)}`);
        // Count the full retained human history before applying the result filter or pagination.
        // Exclude both bot markers, including inconsistent legacy records.
        const rate = (await this.pool.query(`SELECT count(*)::int matches,
        COALESCE(SUM(CASE WHEN record->>'result'='win' THEN 1 ELSE 0 END),0)::int wins,
        COALESCE(SUM(CASE WHEN record->>'result'='loss' THEN 1 ELSE 0 END),0)::int losses,
        COALESCE(SUM(CASE WHEN record->>'result'='draw' THEN 1 ELSE 0 END),0)::int draws
        FROM account_recent_matches WHERE ${conditions.join(" AND ")}
        AND record->>'opponentKind'='human' AND record->>'mode'<>'bot'`, params)).rows[0];
        const winRate = {
            matches: Number(rate?.matches ?? 0),
            wins: Number(rate?.wins ?? 0),
            losses: Number(rate?.losses ?? 0),
            draws: Number(rate?.draws ?? 0),
        };
        const savedDecks = await this.decks(accountId);
        const knownDecks = await this.pool.query("SELECT DISTINCT ON (deck_id) deck_id,deck_name FROM account_deck_matches WHERE account_id=$1 ORDER BY deck_id,(record->>'ownDeckStartedAt')::bigint DESC NULLS LAST", [accountId]);
        const decksById = new Map(savedDecks.map((deck) => [deck.id, { id: deck.id, name: deck.name }]));
        for (const row of knownDecks.rows) {
            if (!decksById.has(row.deck_id)) {
                decksById.set(row.deck_id, { id: row.deck_id, name: row.deck_name });
            }
        }
        let deckStats;
        let deckDetails;
        let recentDeckResults;
        if (filter.deckId) {
            const deck = savedDecks.find((item) => item.id === filter.deckId);
            let sinceChange = null;
            if (deck) {
                const changed = await this.pool.query("SELECT cards_changed_at FROM saved_decks WHERE account_id=$1 AND id=$2", [accountId, deck.id]);
                deckDetails = {
                    deck: {
                        deckId: deck.id,
                        deckName: deck.name,
                        mainDeck: deck.mainDeck,
                        eggDeck: deck.eggDeck,
                        mainDeckArts: deck.mainDeckArts,
                        eggDeckArts: deck.eggDeckArts,
                        format: deck.format,
                    },
                    coverCardId: deck.coverCardId,
                    cardsChangedAt: Number(changed.rows[0]?.cards_changed_at ?? 0),
                };
                sinceChange = await getDeckMatchWinRate({
                    db: this.pool,
                    accountId,
                    filter,
                    compositionSignature: buildDeckCompositionSignature({ compositionKey: buildDeckCompositionKey(deck) }),
                    changedAt: Number(changed.rows[0]?.cards_changed_at ?? 0),
                });
            }
            deckStats = {
                total: await getDeckMatchWinRate({
                    db: this.pool,
                    accountId,
                    filter,
                    matchLimit: getDeckStatsMatchLimit(filter.deckWindow),
                }),
                sinceChange,
            };
            recentDeckResults = await getDeckRecentResults({ db: this.pool, accountId, filter });
        }
        if (filter.result)
            conditions.push(`record->>'result'=$${params.push(filter.result)}`);
        const where = `FROM account_recent_matches WHERE ${conditions.join(" AND ")}`;
        const total = await this.pool.query(`SELECT count(*)::int total ${where}`, params);
        const rows = await this.pool.query(`SELECT record ${where} ORDER BY finished_at DESC, room_id DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`, [...params, limit, (page - 1) * limit]);
        return {
            matches: await Promise.all(rows.rows.map(async ({ record }) => ({
                ...removeBotExperiment(record),
                hasOwnDeck: getStoredMatchOwnDeck({ record }) !== undefined,
                hasOpponentDeck: record.opponentDeck !== undefined &&
                    (record.opponentDeckOwnerAccountId === undefined ||
                        (await this.preferences(record.opponentDeckOwnerAccountId)).shareDeckAfterMatch !== false),
            }))),
            total: Number(total.rows[0]?.total ?? 0),
            winRate,
            decks: [...decksById.values()],
            deckRecords: filter.deckId
                ? undefined
                : await getDeckPerformanceRecords({
                    db: this.pool,
                    accountId,
                    filter,
                    decks: [...decksById.values()],
                    matchLimit: getDeckStatsMatchLimit(filter.deckWindow),
                }),
            deckDetails,
            recentDeckResults,
            deckStats,
        };
    }
    async getMatchOwnDeck({ accountId, matchId }) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT record FROM account_recent_matches WHERE account_id=$1 AND match_id=$2", [accountId, matchId]);
        const record = result.rows[0]?.record;
        return record ? getStoredMatchOwnDeck({ record }) : undefined;
    }
    async getMatchOpponentDeck({ accountId, matchId }) {
        await this.ensureReady();
        const result = await this.pool.query("SELECT record FROM account_recent_matches WHERE account_id=$1 AND match_id=$2", [accountId, matchId]);
        const record = result.rows[0]?.record;
        if (record?.opponentDeck === undefined) {
            return undefined;
        }
        if (record.opponentDeckOwnerAccountId !== undefined &&
            (await this.preferences(record.opponentDeckOwnerAccountId)).shareDeckAfterMatch === false) {
            return undefined;
        }
        return structuredClone({ ...record.opponentDeck, deckId: null });
    }
    async matchSummary(accountId) {
        await this.ensureReady();
        const counts = (await this.pool.query(`SELECT count(*)::int matches,
           COALESCE(SUM(CASE WHEN record->>'result'='win' THEN 1 ELSE 0 END),0)::int wins,
           COALESCE(SUM(CASE WHEN record->>'result'='loss' THEN 1 ELSE 0 END),0)::int losses,
           COALESCE(SUM(CASE WHEN record->>'result'='draw' THEN 1 ELSE 0 END),0)::int draws
         FROM account_recent_matches WHERE account_id=$1`, [accountId])).rows[0];
        const saved = await this.pool.query("SELECT count(*)::int total FROM account_replays WHERE account_id=$1 AND saved_at IS NOT NULL", [accountId]);
        return {
            matches: Number(counts?.matches ?? 0),
            wins: Number(counts?.wins ?? 0),
            losses: Number(counts?.losses ?? 0),
            draws: Number(counts?.draws ?? 0),
            replaysSaved: Number(saved.rows[0]?.total ?? 0),
        };
    }
    async profile(accountId) {
        await this.ensureReady();
        const statsResult = await this.pool.query("SELECT * FROM player_stats WHERE account_id=$1", [accountId]);
        const r = statsResult.rows[0];
        const stats = {
            rankedWins: Number(r?.ranked_wins ?? 0),
            rankedLosses: Number(r?.ranked_losses ?? 0),
            rankedDraws: Number(r?.ranked_draws ?? 0),
            rankedDodges: Number(r?.ranked_dodges ?? 0),
            tournamentWins: Number(r?.tournament_wins ?? 0),
            tournamentLosses: Number(r?.tournament_losses ?? 0),
            tournamentDraws: Number(r?.tournament_draws ?? 0),
            tournamentsPlayed: Number(r?.tournaments_played ?? 0),
            tournamentsWon: Number(r?.tournaments_won ?? 0),
        };
        const snapshotResult = await this.pool.query("SELECT snapshot_id,deck_id,deck_name,main_deck,egg_deck,result FROM match_deck_snapshots WHERE account_id=$1", [
            accountId,
        ]);
        const deckMap = new Map();
        for (const row of snapshotResult.rows) {
            const stat = deckMap.get(row.snapshot_id) ?? {
                snapshotId: row.snapshot_id,
                deckId: row.deck_id,
                deckName: row.deck_name,
                mainDeck: row.main_deck,
                eggDeck: row.egg_deck,
                wins: 0,
                losses: 0,
                draws: 0,
                matches: 0,
            };
            stat.matches++;
            if (row.result === "win")
                stat.wins++;
            else if (row.result === "loss")
                stat.losses++;
            else
                stat.draws++;
            deckMap.set(row.snapshot_id, stat);
        }
        const decks = [...deckMap.values()].sort((a, b) => b.matches - a.matches || a.deckName.localeCompare(b.deckName));
        return {
            stats,
            summary: await this.matchSummary(accountId),
            decks,
        };
    }
    // topCutSize stays NULL here on purpose: the official cut is computed from the confirmed field
    // when check-in closes, not from maxPlayers at creation.
    async createTournament(createdBy, record) {
        await this.ensureReady();
        const input = { ...LEGACY_TOURNAMENT_PROGRAM, ...record };
        const id = record.id ?? randomUUID();
        await this.pool.query("INSERT INTO tournaments (id,name,block,status,starts_at,max_players,created_by,created_at,structure,best_of,top_cut_enabled,allow_bots,rules_snapshot,banlist_policy,banlist_cards,description,password_hash,format,category,random_bot_styles,circuit_id,auto_start,registration_closes_at,check_in_opens_at,check_in_closes_at,round_start_mode,allow_beta_cards) VALUES ($1,$2,$3,'registration',$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26) ON CONFLICT DO NOTHING", [
            id,
            input.name,
            input.block,
            input.startsAt,
            input.maxPlayers,
            createdBy,
            Date.now(),
            input.structure,
            input.bestOf,
            input.topCutEnabled,
            input.allowBots,
            JSON.stringify(input.rules),
            JSON.stringify(input.banlistPolicy),
            JSON.stringify(input.banlistCards),
            input.description ?? "",
            input.passwordHash ?? null,
            input.format ?? "standard",
            input.category ?? TournamentCategory.COMMUNITY.value,
            input.allowBots && input.randomBotStyles,
            input.circuitId ?? null,
            input.autoStart === true,
            input.registrationClosesAt ?? null,
            input.checkInOpensAt ?? null,
            input.checkInClosesAt ?? null,
            input.roundStartMode ?? TournamentRoundStartMode.AUTOMATIC.value,
            input.allowBetaCards === true,
        ]);
        return (await this.tournament(id));
    }
    async tournaments() {
        await this.ensureReady();
        const result = await this.pool.query(`SELECT * FROM tournaments
        ORDER BY CASE WHEN status IN ('finished','cancelled') THEN 1 ELSE 0 END,
        CASE WHEN status IN ('finished','cancelled') THEN -starts_at ELSE starts_at END ASC`);
        return Promise.all(result.rows.map(async (row) => toTournament({
            ...row,
            winner_display_name: await this.tournamentWinnerDisplayName(row),
            registrations: (await this.pool.query(`SELECT COUNT(*) count FROM (
                  SELECT COALESCE(account_id,id) AS entrant FROM tournament_participants
                  WHERE tournament_id=$1 AND status IN ('registered','checked_in','active')
                  UNION
                  SELECT account_id AS entrant FROM tournament_registrations
                  WHERE tournament_id=$1 AND account_id NOT IN (
                    SELECT account_id FROM tournament_participants WHERE tournament_id=$1 AND account_id IS NOT NULL
                  )
                ) entrants`, [row.id])).rows[0]?.count ?? 0,
        })));
    }
    async hasOpenTournamentCreatedBy(accountId) {
        await this.ensureReady();
        const found = await this.pool.query("SELECT 1 FROM tournaments WHERE created_by=$1 AND status NOT IN ('finished','cancelled') LIMIT 1", [accountId]);
        return (found.rowCount ?? 0) > 0;
    }
    async tournament(id) {
        await this.ensureReady();
        const row = (await this.pool.query("SELECT * FROM tournaments WHERE id=$1", [id])).rows[0];
        if (!row)
            return undefined;
        const registrations = (await this.pool.query(`SELECT COUNT(*) count FROM (
                  SELECT COALESCE(account_id,id) AS entrant FROM tournament_participants
                  WHERE tournament_id=$1 AND status IN ('registered','checked_in','active')
                  UNION
                  SELECT account_id AS entrant FROM tournament_registrations
                  WHERE tournament_id=$1 AND account_id NOT IN (
                    SELECT account_id FROM tournament_participants WHERE tournament_id=$1 AND account_id IS NOT NULL
                  )
                ) entrants`, [id])).rows[0]?.count ?? 0;
        return toTournament({ ...row, registrations, winner_display_name: await this.tournamentWinnerDisplayName(row) });
    }
    async tournamentWinnerDisplayName(row) {
        if (row.winner_account_id == null)
            return null;
        const participant = await this.pool.query("SELECT display_name FROM tournament_participants WHERE tournament_id=$1 AND account_id=$2 LIMIT 1", [row.id, row.winner_account_id]);
        if (participant.rows[0])
            return participant.rows[0].display_name;
        const account = await this.pool.query("SELECT display_name FROM accounts WHERE id=$1", [
            row.winner_account_id,
        ]);
        return account.rows[0]?.display_name ?? null;
    }
    async registerTournament(id, accountId) {
        return this.transaction(async (client) => {
            const t = (await client.query("SELECT status,max_players,password_hash FROM tournaments WHERE id=$1 FOR UPDATE", [id])).rows[0];
            if (!t || t.status !== "registration" || t.password_hash)
                return false;
            const registrations = await client.query("SELECT COUNT(*) count FROM tournament_registrations WHERE tournament_id=$1", [id]);
            if (Number(registrations.rows[0]?.count) >= t.max_players)
                return false;
            return ((await client.query("INSERT INTO tournament_registrations (tournament_id,account_id,created_at) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING", [id, accountId, Date.now()])).rowCount === 1);
        });
    }
    // Hard delete, allowed only to the creator and only before the event starts: once it is running
    // or finished the tournament is a record other players appear in, not a draft. Children go first,
    // deepest FK first, so a stray row in any child table cannot leave the transaction half-applied.
    async setTournamentCategory(id, category) {
        await this.ensureReady();
        const result = await this.pool.query("UPDATE tournaments SET category=$2 WHERE id=$1", [id, category]);
        return result.rowCount === 1;
    }
    async setTournamentDiscordAnnounce(id, announce) {
        await this.ensureReady();
        const result = await this.pool.query("UPDATE tournaments SET discord_announce=$2 WHERE id=$1", [id, announce]);
        return result.rowCount === 1;
    }
    async deleteTournament(id, organizerId, canDeleteAny = false) {
        return this.transaction(async (client) => {
            const t = (await client.query("SELECT created_by,status FROM tournaments WHERE id=$1 FOR UPDATE", [id])).rows[0];
            if (!t)
                return "not_found";
            if (!canDeleteAny && t.created_by !== organizerId)
                return "forbidden";
            if (!isTournamentDeletable(t.status))
                return "already_started";
            await client.query("DELETE FROM tournament_game_authorizations WHERE game_id IN (SELECT g.id FROM tournament_games g JOIN match_series s ON s.id=g.series_id JOIN tournament_matches m ON m.id=s.tournament_match_id WHERE m.tournament_id=$1)", [id]);
            await client.query("DELETE FROM tournament_games WHERE series_id IN (SELECT s.id FROM match_series s JOIN tournament_matches m ON m.id=s.tournament_match_id WHERE m.tournament_id=$1)", [id]);
            await client.query("DELETE FROM match_series WHERE tournament_match_id IN (SELECT id FROM tournament_matches WHERE tournament_id=$1)", [id]);
            await client.query("DELETE FROM tournament_standings_snapshots WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_result_ledger WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_matches WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_rounds WHERE phase_id IN (SELECT id FROM tournament_phases WHERE tournament_id=$1)", [id]);
            await client.query("DELETE FROM tournament_phases WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_deadlines WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_events WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_event_sequences WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_participants WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_registrations WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_discord_rounds WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_discord_placements WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_discord_posts WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournament_spectators WHERE tournament_id=$1", [id]);
            await client.query("DELETE FROM tournaments WHERE id=$1", [id]);
            return "deleted";
        });
    }
    async startTournament(id, organizerId) {
        return this.transaction(async (client) => {
            const t = (await client.query("SELECT created_by,status FROM tournaments WHERE id=$1 FOR UPDATE", [id])).rows[0];
            const players = (await client.query("SELECT account_id FROM tournament_registrations WHERE tournament_id=$1 ORDER BY created_at,account_id", [id])).rows;
            if (!t || t.created_by !== organizerId || t.status !== "registration" || players.length < 2)
                return false;
            const size = 2 ** Math.ceil(Math.log2(players.length));
            const rounds = Math.log2(size);
            for (let round = 1; round <= rounds; round++)
                for (let position = 0; position < size / 2 ** round; position++)
                    await client.query("INSERT INTO tournament_matches (id,tournament_id,round,position,status) VALUES ($1,$2,$3,$4,'waiting')", [randomUUID(), id, round, position]);
            for (let position = 0; position < size / 2; position++) {
                const p0 = players[position]?.account_id ?? null, p1 = players[size - 1 - position]?.account_id ?? null;
                await client.query("UPDATE tournament_matches SET player0_account_id=$1,player1_account_id=$2,status=$3 WHERE tournament_id=$4 AND round=1 AND position=$5", [p0, p1, p0 && p1 ? "pending" : "bye", id, position]);
            }
            await client.query("UPDATE tournaments SET status='in_progress' WHERE id=$1", [id]);
            for (const p of players)
                await client.query("INSERT INTO player_stats (account_id,tournaments_played) VALUES ($1,1) ON CONFLICT (account_id) DO UPDATE SET tournaments_played=player_stats.tournaments_played+1", [p.account_id]);
            const byes = (await this.tournamentMatches(id, client)).filter((m) => m.status === "bye");
            for (const match of byes)
                await this.advanceTournamentWinner(id, match, match.player0AccountId ?? match.player1AccountId, client);
            return true;
        });
    }
    async tournamentMatches(id, q = this.pool) {
        await this.ensureReady();
        const result = await q.query("SELECT id,round,position,player0_account_id,player1_account_id,winner_account_id,status FROM tournament_matches WHERE tournament_id=$1 ORDER BY round,position", [id]);
        return result.rows.map((row) => ({
            id: String(row.id),
            round: Number(row.round),
            position: Number(row.position),
            player0AccountId: row.player0_account_id ? String(row.player0_account_id) : null,
            player1AccountId: row.player1_account_id ? String(row.player1_account_id) : null,
            winnerAccountId: row.winner_account_id ? String(row.winner_account_id) : null,
            status: String(row.status),
        }));
    }
    async claimTournamentRoom(matchId, roomId) {
        await this.ensureReady();
        return ((await this.pool.query("UPDATE tournament_matches SET room_id=$1 WHERE id=$2 AND status='pending' AND (room_id IS NULL OR room_id=$1) AND tournament_id NOT IN (SELECT tournament_id FROM tournament_phases) AND tournament_id IN (SELECT id FROM tournaments WHERE status NOT IN ('finished','cancelled'))", [roomId, matchId])).rowCount === 1);
    }
    async releaseTournamentRoom(matchId, roomId) {
        await this.ensureReady();
        await this.pool.query("UPDATE tournament_matches SET room_id=NULL WHERE id=$1 AND room_id=$2 AND status='pending'", [matchId, roomId]);
    }
    async canRecordLegacyTournamentMatch({ client, matchId }) {
        const row = (await client.query("SELECT status FROM tournaments WHERE id IN (SELECT tournament_id FROM tournament_matches WHERE id=$1) AND id NOT IN (SELECT tournament_id FROM tournament_phases) FOR UPDATE", [matchId])).rows[0];
        return row !== undefined && row.status !== "cancelled" && row.status !== "finished";
    }
    async recordTournamentRoomDraw(matchId, roomId, ids, reason, decks) {
        return this.transaction(async (client) => {
            if (!(await this.canRecordLegacyTournamentMatch({ client, matchId }))) {
                return false;
            }
            const valid = (await client.query("SELECT 1 FROM tournament_matches WHERE id=$1 AND room_id=$2 AND status='pending' AND ((player0_account_id=$3 AND player1_account_id=$4) OR (player0_account_id=$4 AND player1_account_id=$3)) FOR UPDATE", [matchId, roomId, ...ids])).rowCount === 1;
            if (!valid)
                return false;
            const recorded = await this.recordMatch({ roomId, mode: "tournament", playerAccountIds: ids, reason, deckSnapshots: decks }, client);
            if (recorded)
                await client.query("UPDATE tournament_matches SET room_id=NULL WHERE id=$1", [matchId]);
            return recorded;
        });
    }
    async recordTournamentRoomResult(matchId, roomId, ids, winner, reason, decks) {
        if (!winner)
            return false;
        return this.transaction(async (client) => {
            if (!(await this.canRecordLegacyTournamentMatch({ client, matchId }))) {
                return false;
            }
            const row = (await client.query("SELECT tournament_id FROM tournament_matches WHERE id=$1 AND room_id=$2 AND status='pending' AND ((player0_account_id=$3 AND player1_account_id=$4) OR (player0_account_id=$4 AND player1_account_id=$3)) FOR UPDATE", [matchId, roomId, ...ids])).rows[0];
            if (!row)
                return false;
            const match = (await this.tournamentMatches(row.tournament_id, client)).find((m) => m.id === matchId);
            if (!(await this.recordMatch({ roomId, mode: "tournament", playerAccountIds: ids, winnerAccountId: winner, reason, deckSnapshots: decks }, client)))
                return false;
            await client.query("UPDATE tournament_matches SET winner_account_id=$1,status='finished' WHERE id=$2", [
                winner,
                matchId,
            ]);
            await this.advanceTournamentWinner(row.tournament_id, match, winner, client);
            return true;
        });
    }
    async advanceTournamentWinner(tournamentId, match, winner, client) {
        const next = (await client.query("SELECT id FROM tournament_matches WHERE tournament_id=$1 AND round=$2 AND position=$3", [tournamentId, match.round + 1, Math.floor(match.position / 2)])).rows[0];
        if (!next) {
            await client.query("UPDATE tournaments SET status='finished',winner_account_id=$1 WHERE id=$2", [
                winner,
                tournamentId,
            ]);
            await client.query("UPDATE player_stats SET tournaments_won=tournaments_won+1 WHERE account_id=$1", [winner]);
            await grantTournamentTrophies({ db: client, tournamentId, standings: async () => [], now: Date.now() });
            return;
        }
        const column = match.position % 2 === 0 ? "player0_account_id" : "player1_account_id";
        await client.query(`UPDATE tournament_matches SET ${column}=$1 WHERE id=$2`, [winner, next.id]);
        await client.query("UPDATE tournament_matches SET status='pending' WHERE id=$1 AND player0_account_id IS NOT NULL AND player1_account_id IS NOT NULL", [next.id]);
    }
    async uniqueName(q, name) {
        const base = name.trim().slice(0, 32) || "Player";
        let candidate = base, suffix = 2;
        while ((await q.query("SELECT 1 FROM accounts WHERE lower(display_name)=lower($1)", [candidate])).rowCount) {
            const tail = `-${suffix++}`;
            candidate = `${base.slice(0, 32 - tail.length)}${tail}`;
        }
        return candidate;
    }
}
function hash(value) {
    return createHash("sha256").update(value).digest("hex");
}
/** The seat outcome a caller that only named a winning ACCOUNT meant. Both seats are people there. */
function seatOutcome(playerAccountIds, winnerAccountId) {
    if (!winnerAccountId)
        return "draw";
    return winnerAccountId === playerAccountIds[0] ? "player0" : "player1";
}
/**
 * What one match meant for one account. `outcome` is authoritative where it exists; rows written
 * before it did fall back to the old winner-account comparison, which was correct for them because
 * every one of them had two human seats.
 */
function resultFor(row, accountId) {
    if (row.outcome === null)
        return row.winner_account_id === null ? "draw" : row.winner_account_id === accountId ? "win" : "loss";
    if (row.outcome === "draw")
        return "draw";
    const seat = row.player0_account_id === accountId ? "player0" : "player1";
    return row.outcome === seat ? "win" : "loss";
}
function removeBotExperiment({ ownDeck: _ownDeck, ownDeckId: _ownDeckId, ownDeckName, ownDeckKey: _ownDeckKey, ownDeckStartedAt: _ownDeckStartedAt, opponentAccountId, opponentDeck: _opponentDeck, opponentDeckOwnerAccountId: _opponentDeckOwnerAccountId, botExperiment: _botExperiment, botArm: _botArm, botArmFallback: _botArmFallback, ...record }) {
    return { ...record, ...(ownDeckName ? { deckName: ownDeckName } : {}), canAddOpponent: Boolean(opponentAccountId) };
}
async function removeExpiredRoomTickets(db, expiredBefore) {
    for (;;) {
        const result = await db.query("DELETE FROM room_tickets WHERE token_hash IN (SELECT token_hash FROM room_tickets WHERE expires_at < $1 LIMIT $2)", [expiredBefore, ROOM_TICKET_CLEANUP_BATCH]);
        if ((result.rowCount ?? 0) < ROOM_TICKET_CLEANUP_BATCH)
            return;
    }
}
function isUniqueViolation(error) {
    return (typeof error === "object" && error !== null && "code" in error && error.code === "23505");
}
/** Adds a match unless the room already has one, then keeps the newest `MATCH_HISTORY_LIMIT` and every saved replay. */
async function addToHistory(client, accountId, roomId, record) {
    if (record.ownDeckId) {
        const deckRecord = {
            finishedAt: record.finishedAt,
            mode: record.mode,
            opponentKind: record.opponentKind,
            opponentName: record.opponentName,
            result: record.result,
            ownDeckSignature: record.ownDeckKey
                ? buildDeckCompositionSignature({ compositionKey: record.ownDeckKey })
                : undefined,
            opponentDeckSignature: record.opponentDeck
                ? buildDeckCompositionSignature({ compositionKey: buildDeckCompositionKey(record.opponentDeck) })
                : undefined,
            opponentDeckName: record.opponentDeck?.deckName,
            opponentFeaturedCardId: record.opponentDeck ? getDeckFeaturedCardId(record.opponentDeck) : undefined,
            opponentDeckOwnerAccountId: record.opponentDeckOwnerAccountId,
            ownDeckStartedAt: record.ownDeckStartedAt,
        };
        await client.query("INSERT INTO account_deck_matches (account_id,room_id,deck_id,deck_name,record) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (account_id,room_id) DO UPDATE SET deck_id=EXCLUDED.deck_id,deck_name=EXCLUDED.deck_name,record=EXCLUDED.record WHERE account_deck_matches.record->>'ownDeckStartedAt' IS NULL", [accountId, roomId, record.ownDeckId, record.ownDeckName ?? record.ownDeckId, JSON.stringify(deckRecord)]);
    }
    await client.query("INSERT INTO account_recent_matches (account_id,room_id,match_id,finished_at,record) VALUES ($1,$2,$3,$4,$5) ON CONFLICT (account_id,room_id) DO NOTHING", [accountId, roomId, record.id, record.finishedAt, JSON.stringify(record)]);
    await client.query(`DELETE FROM account_recent_matches WHERE account_id=$1
       AND room_id IN (SELECT room_id FROM account_recent_matches WHERE account_id=$1 ORDER BY finished_at DESC,room_id DESC OFFSET $2)
       AND match_id NOT IN (SELECT match_id FROM account_replays WHERE account_id=$1 AND saved_at IS NOT NULL)`, [accountId, MATCH_HISTORY_LIMIT]);
}
/** Choosing initials hides a linked Discord picture from every reader, so the url never leaves the store. */
function toAccount(row) {
    const avatarId = isDigimonWorldAvatarId(row.avatar_id) ? row.avatar_id : null;
    const avatarImageVersion = row.avatar_image_version == null ? null : Number(row.avatar_image_version);
    // The version in the URL is what makes an immutable cache safe: a new upload yields a new URL.
    const uploadedUrl = avatarImageVersion === null ? null : `/account/avatar/${row.id}/image?v=${avatarImageVersion}`;
    const avatarUrl = uploadedUrl ?? (row.avatar_id === INITIALS_AVATAR ? null : row.avatar_url);
    const roles = row.roles.filter(isAccountRole);
    return {
        id: row.id,
        displayName: row.display_name,
        avatarUrl,
        avatarId,
        avatarSource: uploadedUrl ? "upload" : avatarId ? "digimon" : avatarUrl ? "discord" : "initials",
        avatarImageVersion,
        roles,
        isAdmin: hasAccountCapability({ roles, capability: "canAdminister" }),
    };
}
function normalizeDisplayName(input) {
    const value = input.normalize("NFKC").trim().replace(/\s+/gu, " ");
    if (value.length < 3 || value.length > 32 || !/[\p{L}\p{N}]/u.test(value) || !/^[\p{L}\p{N}_ -]+$/u.test(value))
        throw new InvalidDisplayNameError("invalid display name");
    return value;
}
function toTournament(row) {
    return {
        id: String(row.id),
        name: String(row.name),
        description: String(row.description ?? ""),
        passwordProtected: Boolean(row.password_hash),
        discordAnnounce: row.discord_announce === true,
        spectatorPolicy: isTournamentSpectatorPolicy(row.spectator_policy)
            ? row.spectator_policy
            : TournamentSpectatorPolicy.NOBODY.value,
        category: (row.category ?? TournamentCategory.COMMUNITY.value),
        format: (row.format ?? "standard"),
        block: String(row.block),
        status: String(row.status),
        startsAt: Number(row.starts_at),
        maxPlayers: Number(row.max_players),
        createdBy: String(row.created_by),
        winnerAccountId: row.winner_account_id == null ? null : String(row.winner_account_id),
        winnerDisplayName: row.winner_display_name == null ? null : String(row.winner_display_name),
        registrations: Number(row.registrations),
        circuitId: row.circuit_id == null ? null : String(row.circuit_id),
        autoStart: row.auto_start === true,
        allowBetaCards: row.allow_beta_cards === true,
        roundStartMode: (row.round_start_mode ?? TournamentRoundStartMode.AUTOMATIC.value),
        ...toTournamentProgram(row),
    };
}
// Defaults here mirror the migration backfills rather than inventing a second source of truth: a row
// that predates a column reads back as what that backfill would have written.
function toTournamentProgram(row) {
    return {
        structure: (row.structure == null ? "single_elimination" : String(row.structure)),
        bestOf: Number(row.best_of ?? 1) === 3 ? 3 : 1,
        topCutEnabled: row.top_cut_enabled === true,
        topCutSize: row.top_cut_size == null ? null : Number(row.top_cut_size),
        allowBots: row.allow_bots === true,
        randomBotStyles: row.random_bot_styles === true,
        rules: parseJson(row.rules_snapshot) ?? null,
        banlistPolicy: parseJson(row.banlist_policy) ?? { mode: "none" },
        banlistCards: parseJson(row.banlist_cards) ?? [],
    };
}
// pg returns jsonb already parsed, but a driver or fake that hands back the raw text must not turn
// a frozen snapshot into a string silently.
function parseJson(value) {
    if (value == null)
        return undefined;
    if (typeof value !== "string")
        return value;
    try {
        return JSON.parse(value);
    }
    catch {
        return undefined;
    }
}
