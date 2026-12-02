import type { ServerEvent } from "@aegis/shared";
import { type BotLineEntry } from "@aegis/shared/bot/BotLine";
import type { Seat } from "@aegis/shared/schema/enums";
type Params = {
    event: ServerEvent;
    botSeat: Seat;
    securityCounts: readonly [number, number];
    turnCount: number;
    isBoss: boolean;
};
type Result = {
    line: BotLineEntry;
    key: string;
    cardId?: string;
};
export declare function getBotLine({ event, botSeat, securityCounts, turnCount, isBoss }: Params): Result | undefined;
export {};
//# sourceMappingURL=getBotLine.d.ts.map