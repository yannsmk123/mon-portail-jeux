import { type Permanent } from "@aegis/shared";
import type { EffectContext } from "../EffectContext.js";
/**
 * An Option card in the battle area. A DUAL card on the field is a Digimon unless an effect
 * placed it there as an Option (CR 4-6-3; KB Q6436). Reads the definition through the effect
 * context, like the rest of the interpreter.
 */
export declare function isOptionPermanent(ctx: EffectContext, permanent: Permanent): boolean;
/**
 * Trash Option permanents from the battle area. Trashing is not deletion (CR 4-16-3), so this
 * goes through the trash verb: no deletion windows, no "can't be deleted" gate, and no
 * `deletedPermanents` narration. Returns how many of the Options left the battle area.
 */
export declare function trashOptionPermanents(ctx: EffectContext, options: readonly Permanent[]): Promise<number>;
/** Pay ＜Delay＞'s cost by trashing its source from the battle area (CR 16-17-1). */
export declare function trashDelaySource(ctx: EffectContext, source: Permanent): Promise<number>;
//# sourceMappingURL=optionTrash.d.ts.map