import type { EffectContext } from "../EffectContext.js";
import type { Action } from "@aegis/shared";
/**
 * Keywords whose "gain" performs a VERB (a one-shot action) rather than conferring a
 * passive/continuous ability. Granting these as a continuous keyword would silently
 * drop their effect, so the interpreter routes them to `unsupported` until each
 * verb is wired. Every OTHER keyword (Blocker, Rush, Jamming, Raid, Reboot, Barrier,
 * Evade, Save, Decoy, Security Attack, ...) is a continuous ability recorded in the
 * continuous-effect ledger via `grantKeyword`.
 */
export declare const ACTION_TYPE_KEYWORDS: Set<string>;
export declare class UnsupportedEffectError extends Error {
    readonly cardId: string;
    readonly action: Action;
    constructor(cardId: string, action: Action, detail: string);
}
export declare function unsupported(ctx: EffectContext, action: Action, detail: string): void;
//# sourceMappingURL=errors.d.ts.map