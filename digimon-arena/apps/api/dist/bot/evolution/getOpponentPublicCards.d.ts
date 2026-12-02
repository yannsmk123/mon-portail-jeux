import { type GameState, type Seat } from "@aegis/shared";
type PublicCards = {
    main: string[];
    eggs: string[];
};
export declare function getOpponentPublicCards({ state, opponentSeat }: {
    state: GameState;
    opponentSeat: Seat;
}): PublicCards;
export {};
//# sourceMappingURL=getOpponentPublicCards.d.ts.map