import type { CardDefinition } from "@aegis/shared";
import type { CardSource } from "../../engine/effects/CardSource.js";
import type { EffectContext } from "../../engine/effects/EffectContext.js";
export declare function hasTrait(definition: CardDefinition, names: readonly string[]): boolean;
export declare function mill(ctx: EffectContext, source: CardSource, count: number): Promise<void>;
//# sourceMappingURL=support.d.ts.map