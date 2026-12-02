import type { GameState } from "@aegis/shared/schema/GameState";
import { type Seat } from "@aegis/shared/schema/enums";
import type { ServerEvent } from "@aegis/shared/protocol/events";
type Params = {
    state: GameState;
    emit: (event: ServerEvent) => void;
    declareDeckOutLoss?: (seat: Seat) => void;
};
export declare function prepareManualTurn({ state, emit, declareDeckOutLoss }: Params): void;
export {};
//# sourceMappingURL=prepareManualTurn.d.ts.map