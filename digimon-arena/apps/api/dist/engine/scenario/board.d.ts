import { CardInstance, Permanent, type GameState, type Seat } from "@aegis/shared";
export type { CardSpec, PermanentSpec, SeatSpec, BoardSpec } from "./types.js";
import type { CardSpec, PermanentSpec, BoardSpec } from "./types.js";
export interface BoardIds {
    next(): number;
    prefix: string;
    named?: boolean;
}
export declare function createBoardIds(prefix?: string): BoardIds;
/** Build a bare `CardInstance` — a hand/deck/trash/security card, not yet on the board. */
export declare function makeInstance(cardId: string, seat: Seat, faceUp: boolean, ids?: BoardIds): CardInstance;
/**
 * Build a battle-area `Permanent` with a face-up top card. `cardId` only affects what the
 * top card claims to be (`AD1-001` — an arbitrary Lv.4 Digimon — unless overridden); `dp`
 * is the permanent's actual (base and current) DP.
 */
export declare function makeDigimon(seat: Seat, dp: number, cardId?: string, ids?: BoardIds): Permanent;
/** Alias -> its stable card identity and, for a seeded field card, original permanent identity. */
export type AliasTable = Map<string, {
    kind: "permanent" | "instance";
    id: string;
    instanceId?: string;
}>;
export declare function buildInstance(spec: CardSpec, seat: Seat, defaultFaceUp: boolean, aliases: AliasTable, ids?: BoardIds): CardInstance;
export declare function buildPermanent(spec: PermanentSpec | string, seat: Seat, aliases: AliasTable, ids?: BoardIds): Permanent;
export declare function layBoard(state: GameState, board: BoardSpec, aliases: AliasTable, ids?: BoardIds): void;
/**
 * A face-down security card owned by `seat`.
 *
 * The default is an inert main-deck Digimon: BT1-009 Monodramon, level 3, 3000 DP, no effects. The
 * previous default (BT1-001) is a Digi-Egg, which can never legally be in a security stack — a
 * numeric `security: <n>` fixture built a board no game can reach, and its 0 DP quietly made
 * every security battle a win for the attacker.
 */
export declare function makeSecurityCard(seat: Seat, n: number, cardId?: string): CardInstance;
//# sourceMappingURL=board.d.ts.map