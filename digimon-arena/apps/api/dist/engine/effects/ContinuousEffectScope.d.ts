/** Async mutation tier for one match, isolated from other matches and sibling flows. */
export declare class ContinuousEffectScope {
    private readonly key;
    getStore(): boolean | undefined;
    run<T>(continuous: boolean, body: () => T): T;
}
//# sourceMappingURL=ContinuousEffectScope.d.ts.map