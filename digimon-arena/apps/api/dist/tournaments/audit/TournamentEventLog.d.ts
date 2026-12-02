import type { Queryable } from "../../db/migrator.js";
export type TournamentActorKind = "organizer" | "participant" | "system" | "scheduler";
export type TournamentSubjectKind = "tournament" | "phase" | "round" | "match" | "series" | "participant";
/**
 * Every command that can appear in the trail. A union rather than a free string so a new command
 * has to be declared here — the trail's vocabulary is part of the contract a replay depends on.
 */
export type TournamentCommandName = "decide_series" | "swap_pairings" | "concede_match" | "disqualify" | "cancel_tournament" | "round_start_mode_changed" | "correct_result" | "administrative_loss" | "deadline_resolved" | "bot_fill" | "round_published" | "round_closed" | "top_cut_started" | "series_resolved" | "bracket_advanced" | "tournament_finished";
export type TournamentEventInput = {
    tournamentId: string;
    actorKind: TournamentActorKind;
    /** Account id for a human actor; the literal "system" or "scheduler" for a machine one. */
    actorId: string;
    command: TournamentCommandName;
    /** Idempotency key. A retried command with the same id appends nothing and reports `replayed`. */
    commandId: string;
    reason: string;
    reasonCode: string;
    subjectKind?: TournamentSubjectKind;
    subjectId?: string | null;
    phaseId?: string | null;
    roundId?: string | null;
    matchId?: string | null;
    seriesId?: string | null;
    participantId?: string | null;
    before?: unknown;
    after?: unknown;
    now?: number;
};
export type TournamentEvent = {
    id: string;
    sequence: number;
    tournamentId: string;
    actorKind: TournamentActorKind;
    actorId: string;
    command: TournamentCommandName;
    commandId: string;
    reason: string;
    reasonCode: string;
    subjectKind: TournamentSubjectKind | null;
    subjectId: string | null;
    phaseId: string | null;
    roundId: string | null;
    matchId: string | null;
    seriesId: string | null;
    participantId: string | null;
    before: unknown;
    after: unknown;
    createdAt: number;
};
export type AppendResult = {
    kind: "appended";
    event: TournamentEvent;
} | {
    kind: "replayed";
    event: TournamentEvent;
};
export declare class MissingReasonError extends Error {
}
/**
 * Appends one row to the audit ledger, inside the caller's transaction.
 *
 * It takes a `Queryable` rather than a pool on purpose: the event must commit with the change it
 * describes or not at all. An event written on its own connection would survive a rolled-back
 * command and describe something that never happened, which is strictly worse than no trail.
 *
 * Idempotent on `commandId`: a retried command finds its own row and gets it back as `replayed`,
 * so the caller can skip re-applying the change instead of applying it twice.
 */
export declare function appendTournamentEvent(db: Queryable, input: TournamentEventInput): Promise<AppendResult>;
/** The whole trail for one tournament, in the order it happened. */
export declare function readTournamentEvents(db: Queryable, tournamentId: string): Promise<TournamentEvent[]>;
/**
 * One command's event, by its idempotency key. A point lookup on `UNIQUE (tournament_id,
 * command_id)` — the caller must never scan the trail to answer this, since a long-running
 * tournament's trail grows without bound while this stays one index probe.
 */
export declare function findEventByCommandId(db: Queryable, tournamentId: string, commandId: string): Promise<TournamentEvent | undefined>;
//# sourceMappingURL=TournamentEventLog.d.ts.map