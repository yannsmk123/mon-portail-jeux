import { type CardDefinition } from "@aegis/shared";
import type { CardSource } from "../../engine/effects/CardSource.js";
import type { EffectContext } from "../../engine/effects/EffectContext.js";
export declare function hasSaveText(definition: CardDefinition): boolean;
export declare function tamerIds(ctx: EffectContext, source: CardSource): string[];
export declare function saveSelf(ctx: EffectContext, source: CardSource): Promise<void>;
export declare function saveDigimonInTrash(ctx: EffectContext, source: CardSource): string[];
export declare function drawIfHostHasSave(ctx: EffectContext, source: CardSource): Promise<void>;
//# sourceMappingURL=saveSupport.d.ts.map