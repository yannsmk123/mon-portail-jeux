import type { GameState, Seat } from "@aegis/shared";
export declare function recordDigimonAttack(state: GameState, seat: Seat): void;
export declare function rollTurnActivity(state: GameState): void;
export declare function attackedWithDigimonInCurrentOrPreviousTurn(state: GameState, seat: Seat): boolean;
/** Whether a player has attacked with a Digimon during the currently ending turn. */
export declare function attackedWithDigimonThisTurn(state: GameState, seat: Seat): boolean;
//# sourceMappingURL=turnActivity.d.ts.map