import { type Seat, type ServerEvent } from "@aegis/shared";
import type { SeenOpponentCards } from "#api/bot/evolution/SeenOpponentCards";
export declare function createSeenOpponentCardsTracker({ observer }: {
    observer: Seat;
}): {
    observeEvent: (event: ServerEvent) => void;
    snapshot: () => SeenOpponentCards;
};
//# sourceMappingURL=createSeenOpponentCardsTracker.d.ts.map