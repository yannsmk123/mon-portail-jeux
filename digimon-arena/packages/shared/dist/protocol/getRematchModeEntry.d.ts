import { RematchMode } from "#shared/protocol/RematchMode";
type Params = {
    mode: unknown;
};
export declare function getRematchModeEntry({ mode }: Params): (typeof RematchMode)[keyof typeof RematchMode];
export {};
//# sourceMappingURL=getRematchModeEntry.d.ts.map