import type { EffectContext } from "#api/engine/effects/context/effectContext";
type Params<T> = {
    ctx: EffectContext;
    subCtx: EffectContext;
    decodeText: string | undefined;
    body: () => Promise<T>;
};
export declare function runWithReplacementSource<T>({ ctx, subCtx, decodeText, body }: Params<T>): Promise<T>;
export {};
//# sourceMappingURL=runWithReplacementSource.d.ts.map