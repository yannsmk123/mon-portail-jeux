import type { GameState } from "@aegis/shared/schema/GameState";
import { type Seat } from "@aegis/shared/schema/enums";
import type { IntentResult } from "@aegis/shared/protocol/intents";
import type { ServerEvent } from "@aegis/shared/protocol/events";
type Params = {
    state: GameState;
    seed: number;
    randomKey?: string;
    emit: (event: ServerEvent) => void;
    restart?: (firstSeat: Seat) => void;
    declareDeckOutLoss?: (seat: Seat) => void;
};
export declare class ManualController {
    private readonly params;
    private checkpoint?;
    private readonly requests;
    private readonly inspections;
    private permanentSequence;
    constructor(params: Params);
    begin(): void;
    apply(seat: Seat, value: unknown): IntentResult;
    private require;
    private getPermanent;
    private getZone;
    private getSource;
    private removePermanent;
    private takeSource;
    private setPrintedDp;
    private addCard;
    private prepareMove;
    private prepareCommand;
    private prepareBreeding;
    private refreshBreedingOptions;
    private getReveals;
    private clearSignal;
    private refreshPublicReferences;
    private clearReveals;
    private clearCombat;
    private refreshInspections;
}
export {};
//# sourceMappingURL=ManualController.d.ts.map