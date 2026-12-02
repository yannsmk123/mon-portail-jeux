import { type Seat } from "@aegis/shared/schema/enums";
import type { ScenarioFixture, ScenarioOpponent, SeatSpec } from "#api/engine/scenario/types";
type Params = {
    name: string;
    memory?: number;
    turnSeat?: Seat;
    player: SeatSpec;
    opponent?: SeatSpec;
    opponentPolicy?: ScenarioOpponent;
    opening?: readonly [readonly string[], readonly string[]];
};
export declare function buildKeywordDrillFixture({ name, memory, turnSeat, player, opponent, opponentPolicy, opening, }: Params): ScenarioFixture;
export {};
//# sourceMappingURL=buildKeywordDrillFixture.d.ts.map