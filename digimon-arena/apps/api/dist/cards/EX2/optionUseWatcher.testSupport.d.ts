import { type EngineSetup, type PermanentSpec } from "../../engine/testkit/harness.js";
import "../BT1/BT1-102.js";
import "../BT8/BT8-097.js";
import "../BT10/BT10-100.js";
import "../BT17/BT17-035.js";
import "../ST22/ST22-05.js";
import "../ST22/ST22-10.js";
/**
 * A "when you use an Option card with a cost of 2 or more" watcher under test. `host` is the
 * seat-0 permanent that carries the watcher (the card itself, or a Digimon with it in its
 * digivolution cards) and must use the alias `host`.
 */
export interface OptionWatcher {
    host: PermanentSpec;
    reward: {
        kind: "memory";
    } | {
        kind: "draw";
    } | {
        kind: "minusDp";
        amount: number;
    };
}
/**
 * Use Crimson Blaze (use cost 6, reduced to 4 by two opposing Digimon) with a 3000 DP
 * `doomed` and a 7000 DP `survivor` on the other side. Its [Main] deletes the doomed one.
 * Records whether `doomed` was still on the field at the moment the watcher's reward landed.
 */
export declare function useOptionWhoseMainDeletes(watcher: OptionWatcher): Promise<{
    s: EngineSetup;
    doomedOnFieldAtReward: boolean | undefined;
    doomedTrashed: boolean;
    survivorDp: number | undefined;
}>;
/**
 * Use Impulse Memory Boost! (use cost 3) from hand, then on the next own turn activate its
 * ＜Delay＞ from the battle area. Reports whether the watcher rewarded each of the two.
 */
export declare function useThenActivateDelay(watcher: OptionWatcher): Promise<{
    rewardedOnUse: boolean;
    rewardedOnDelay: boolean;
    delayMemoryGain: number;
}>;
/**
 * Use Crimson Blaze while five opposing Digimon reduce its use cost from 6 to 1. None of the
 * opposing Digimon has 6000 DP or less, so its [Main] deletes nothing.
 */
export declare function useOptionWithUseCostReducedToOne(watcher: OptionWatcher): Promise<{
    memoryPaid: number;
    rewarded: boolean;
}>;
/**
 * Digivolve a vanilla level 4 into BT17-035 Taomon, whose [When Digivolving] uses Blade of
 * the True (use cost 2) from hand with the cost to pay reduced by 2.
 */
export declare function useOptionWithPaymentReducedToZero(watcher: OptionWatcher): Promise<{
    memoryPaid: number;
    rewarded: boolean;
}>;
/**
 * Digivolve ST22-04 Taomon into ST22-05 Sakuyamon, whose [When Digivolving] uses Amethyst
 * Mandala (use cost 6) from hand without paying the cost.
 */
export declare function useOptionWithoutPaying(watcher: OptionWatcher): Promise<{
    memoryPaid: number;
    rewarded: boolean;
}>;
//# sourceMappingURL=optionUseWatcher.testSupport.d.ts.map