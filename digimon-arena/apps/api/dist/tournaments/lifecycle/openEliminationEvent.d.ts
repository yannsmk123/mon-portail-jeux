import type { ParticipantStore } from "../participants/index.js";
import type { BotSeatingStore } from "../bots/index.js";
import type { BracketView, EliminationStore } from "../elimination/index.js";
/**
 * The one ordering that turns a registration list into a running single-elimination event.
 *
 * Three steps that must happen in this order and no other:
 *
 *  1. **Close check-in.** Everyone who showed up becomes `active` with their deck frozen; everyone
 *     who did not is dropped as a no-show. Only after this does "the confirmed field" mean anything.
 *  2. **Fill with bots, if the event published that it would.** Counted against the confirmed field,
 *     never against registrations, so a no-show produces a bye and not a machine in their seat.
 *     Below the minimum this reports `cancel` and NOTHING is drawn — an event two people short is
 *     cancelled, not completed with bots.
 *  3. **Draw the bracket.** By now the field is final, which is why the seeding never has to be
 *     revisited.
 *
 * This lives here rather than in any of the three stores because none of them should know about the
 * others; it is the seam the tournament manager will absorb when it takes over the lifecycle
 * commands. Idempotent throughout: each step is itself idempotent, so a retry after a partial
 * failure completes the sequence rather than repeating it.
 */
export type OpenEliminationOutcome = {
    kind: "running";
    bracket: BracketView;
    botsSeated: number;
} | {
    kind: "cancel";
    reason: "below_minimum";
} | {
    kind: "failed";
    reason: string;
};
export declare function openEliminationEvent(input: {
    tournamentId: string;
    participants: ParticipantStore;
    bots: BotSeatingStore;
    elimination: EliminationStore;
    now?: number;
}): Promise<OpenEliminationOutcome>;
//# sourceMappingURL=openEliminationEvent.d.ts.map