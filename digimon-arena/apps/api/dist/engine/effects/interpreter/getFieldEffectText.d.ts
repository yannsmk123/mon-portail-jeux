import type { Action } from "@aegis/shared/effects/ir/actions/action";
import type { EffectContext } from "#api/engine/effects/context/effectContext";
type Params = {
    action: Action;
    ctx: EffectContext;
};
export declare function getFieldEffectText({ action, ctx }: Params): string | undefined;
export {};
//# sourceMappingURL=getFieldEffectText.d.ts.map