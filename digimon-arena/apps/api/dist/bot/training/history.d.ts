import type { Seat, ServerEvent } from "@aegis/shared";
import type { TrainingObservation } from "./observation.js";
export declare const HISTORY_LIMIT = 64;
export interface ObservedHistoryEvent {
    kind: string;
    seat?: Seat;
    cardIds: string[];
    amount?: number;
}
export interface KnownHistoricalCard {
    instanceId: string;
    cardId: string;
    ownerSeat?: Seat;
}
export interface ObservedHistory {
    /** Historical identities only: this does not locate cards in hidden zones. */
    seenCardIds: string[];
    /** Distinct observed copies, with last known ownership; no current hidden location. */
    knownCards: KnownHistoricalCard[];
    recent: ObservedHistoryEvent[];
}
/** Consumes broadcast facts and already-filtered observations, never authoritative hidden zones. */
export declare function createObservationHistory(): {
    observeEvent(event: ServerEvent): void;
    observe(observation: TrainingObservation): void;
    snapshot(): ObservedHistory;
};
//# sourceMappingURL=history.d.ts.map