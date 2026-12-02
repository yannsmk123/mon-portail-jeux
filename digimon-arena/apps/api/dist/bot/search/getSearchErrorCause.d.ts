import type { LiveSearchErrorStage } from "#api/bot/search/LiveSearchErrorStage";
type Params = {
    error: unknown;
    stage: LiveSearchErrorStage;
};
export declare function getSearchErrorCause({ error, stage }: Params): string;
export {};
//# sourceMappingURL=getSearchErrorCause.d.ts.map