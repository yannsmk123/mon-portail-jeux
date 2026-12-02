import type { Seat } from "@aegis/shared/schema/enums";
import type { LevelSearchTiming } from "#api/bot/levels/LevelSearchTiming";
type Options = {
    searchTiming?: LevelSearchTiming;
};
export declare function runLevelPanelGame(input: unknown, { searchTiming }?: Options): Promise<{
    valid: boolean;
    win: boolean | null;
    reason: string;
    turn: number;
    ms: number;
    style: {
        gameLengthTurns: number;
        seats: [import("#api/bot/style/measureStyleEvents").SeatStyleMetrics, import("#api/bot/style/measureStyleEvents").SeatStyleMetrics];
    };
    latencies: number[][];
    searchFallbacks: (import("../search/LiveSearchFallback.js").LiveSearchFallbackCounts | null)[];
    searchErrors: (Record<string, number> | null)[];
    problem?: {
        rejections: {
            seat: Seat;
            intent: string;
            reason: string;
            details?: import("@aegis/shared").Intent;
            cardId?: string;
            hostCardId?: string;
            phase?: import("@aegis/shared/schema/enums").Phase;
            turnCount?: number;
        }[];
        errors: string[];
        timedOut: boolean;
        fallbacks: {
            timeout: number;
            error: number;
        }[];
    } | undefined;
}>;
export {};
//# sourceMappingURL=runLevelPanelGame.d.ts.map