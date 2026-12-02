import { type Permanent } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "./subtriggers.js";
export declare const GUARD_EFFECT_TEXT = "\uFF1CGuard\uFF1E: you may delete this Digimon to prevent your other Digimon from leaving.";
/** CR §16-45: each live Guard holder protects its controller's OTHER Digimon. */
export declare function guardLeaveReplacements(holderIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    isBattleAreaDigimon(permanent: Permanent | undefined): boolean;
    hasGuard(id: string): boolean;
}): ReplacementSubscriptionPrevent[];
//# sourceMappingURL=guard.d.ts.map