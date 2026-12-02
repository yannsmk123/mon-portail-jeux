import { type DecisionRequest, type GameState, type Seat } from "@aegis/shared";
import type { ObservedHistory } from "./history.js";
import type { SelectionCard } from "./decisions.js";
/** Public engine projections, never reconstructed from printed card text. */
export declare const OBSERVED_STATUS_FIELDS: readonly ["summoningSick", "cannotAttack", "cannotBlock", "cannotSuspend", "cannotDigivolve", "cannotUnsuspend", "cannotActivateWhenDigivolving", "immuneToOpponentDigimonEffects", "immuneToOpponentOptionEffects", "immuneToOpponentTamerEffects", "protectedFromDpReduction", "protectedFromDeDigivolve", "protectedFromEffectDeletion", "protectedFromEffectReturn", "attacksAtStartOfMainPhase", "burstDigivolvePendingTrash", "enteredByEffect", "placedByEffect"];
export interface ObservedCard extends SelectionCard {
    instanceId: string;
    faceUp: boolean;
    ownerSeat?: Seat;
    level?: number;
    kinds?: readonly string[];
}
export interface ObservedPermanent {
    permanentId: string;
    top: ObservedCard;
    stack: ObservedCard[];
    linked: ObservedCard[];
    dp: number;
    suspended: boolean;
    keywords: string[];
    statuses: Record<(typeof OBSERVED_STATUS_FIELDS)[number], boolean>;
    securityAttack: number;
    inBreeding: boolean;
    enteredThisTurn: boolean;
    canAttackPlayer: boolean;
    attackablePermanentIds: string[];
    activatableEffectsJson: string;
}
export interface TrainingObservation {
    schemaVersion: 4;
    seat: Seat;
    turnSeat: Seat;
    turn: number;
    phase: string;
    memory: number;
    players: {
        seat: Seat;
        handCount: number;
        deckCount: number;
        eggDeckCount: number;
        securityCount: number;
        hand: ObservedCard[];
        trash: ObservedCard[];
        delay: ObservedCard[];
        faceUpSecurity: ObservedCard[];
        board: ObservedPermanent[];
        breeding?: ObservedPermanent;
    }[];
    revealed: ObservedCard[];
    history: ObservedHistory;
}
/** Deliberate allowlist: no schema.toJSON(), deck order, or opponent hand traversal. */
export declare function trainingObservation(state: GameState, seat: Seat, request?: DecisionRequest): TrainingObservation;
/** The same visible information feeds joint-choice legality and policy features. */
export declare function selectionCards(observation: TrainingObservation): Map<string, SelectionCard>;
//# sourceMappingURL=observation.d.ts.map