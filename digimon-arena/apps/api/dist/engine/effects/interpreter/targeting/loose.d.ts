import type { EffectContext, SeatScopedDecisionApi } from "../../EffectContext.js";
import type { CardDefinition, Seat, Target, ZoneRef } from "@aegis/shared";
/** Default play-zones for a PlayWithoutCost whose `from` was not stated: the hand. */
export declare const DEFAULT_PLAY_ZONES: ZoneRef[];
export interface LooseCandidate {
    instanceId: string;
    cardId: string;
    artId?: string;
    ownerSeat: Seat;
    /** The host permanent ID when this card sits in a permanent's stack/linked list; undefined for hand/trash/deck/security cards. */
    hostPermanentId?: string;
    /** Whether this loose card is currently face-up (stacked zones only; undefined elsewhere). */
    faceUp?: boolean;
}
/** Read a player's loose cards in a zone, paired with controller seat. */
export declare function looseCardsInZone(ctx: EffectContext, seat: Seat, zone: ZoneRef): LooseCandidate[];
/**
 * Resolve a Target's filter to candidate loose instance ids across `zones`. Exported so a
 * card A3 can prove the load-bearing filter-resolution path discriminates (e.g. BT25-089's
 * `hasLinkRequirement` ＜Link＞-capability gate over hand/digivolution link material).
 */
/**
 * Normalize a filter's `zone` into a list. A filter may name one zone or pool several
 * ("from your trash or your Digimon's digivolution cards" — EX9-057).
 */
export declare function zoneList(zone: ZoneRef | ZoneRef[] | undefined): ZoneRef[];
export declare function candidateLooseInstances(ctx: EffectContext, target: Target, zones: ZoneRef[], projectDefinition?: (definition: CardDefinition) => CardDefinition): LooseCandidate[];
export declare function findLooseCandidateByInstance(ctx: EffectContext, instanceId: string): LooseCandidate | undefined;
/**
 * Prompt `asker` to pick up to `count` of `candidates` (min = count unless the target is
 * "up to"); returns the chosen instance ids. A trivial choice (<=count candidates and not
 * "up to") is auto-resolved without prompting anyone. `asker` defaults to `ctx.ask` (the
 * effect's controller); a `Trash`/`HandManipulation` action with `chooser: "opponent"`
 * (e.g. "your opponent trashes 1 card in their hand") passes `requireOpponentAsk(ctx)`
 * instead, so the OWNER of the candidate hand picks their own card rather than the
 * controller reaching into it.
 */
export declare function pickLoose(ctx: EffectContext, target: Target, candidates: LooseCandidate[], cap?: number, asker?: SeatScopedDecisionApi, visible?: string[]): Promise<string[]>;
//# sourceMappingURL=loose.d.ts.map