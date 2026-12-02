import type { PermanentFilterMatchParams } from "#api/engine/effects/interpreter/matching/PermanentFilterMatchParams";
type Params = PermanentFilterMatchParams & {
    permanentId: string;
};
export declare function createTrackedGrantActivity(params: Params): () => boolean;
export {};
//# sourceMappingURL=createTrackedGrantActivity.d.ts.map