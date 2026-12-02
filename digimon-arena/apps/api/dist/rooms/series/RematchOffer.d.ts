import type { GameState } from "@aegis/shared/schema/GameState";
import type { Seat } from "@aegis/shared/schema/enums";
import { type GameResult } from "#api/rooms/series/seriesRules";
import type { RematchOpening } from "#api/rooms/series/CasualSeries";
type RematchOfferParams = {
    readState: () => GameState;
    startSeries: (opening: RematchOpening) => boolean;
    afterSeries: boolean;
};
type OpenParams = {
    result: GameResult;
    departed: boolean;
};
export declare class RematchOffer {
    private readonly params;
    private firstSeat;
    private result;
    constructor(params: RematchOfferParams);
    noteFirstSeat(seat: Seat): void;
    open({ result, departed }: OpenParams): void;
    close(): void;
    handleMessage(seat: Seat, payload: unknown): void;
    private offer;
    private answer;
    private accept;
    private setStatus;
    private readSeries;
}
export {};
//# sourceMappingURL=RematchOffer.d.ts.map