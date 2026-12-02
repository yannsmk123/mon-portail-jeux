import type { Permanent, PreventionKeyword } from "@aegis/shared";
import type { GameEngine } from "#api/engine/GameEngine";
type KeywordDeletionPreventedParams = {
    keyword: PreventionKeyword;
    saved: Permanent;
    paid?: Permanent;
};
export declare function emitKeywordDeletionPrevented(engine: GameEngine, { keyword, saved, paid }: KeywordDeletionPreventedParams): void;
export {};
//# sourceMappingURL=emitKeywordDeletionPrevented.d.ts.map