import { type EngineSetup } from "../../engine/testkit/harness.js";
import "../index.js";
/**
 * Digivolves `cardId` onto an [RB1-008 BetelGammamon], whose [When Digivolving] plays
 * [Hiro Amanokawa] from hand, and settles. The copied [When Digivolving] only reaches the
 * new top card through its "gains all effects of cards with [Gammamon] in their names".
 */
export declare function digivolveOverWhenDigivolvingGammamon(cardId: string): Promise<EngineSetup>;
export declare function hiroWasPlayed(s: EngineSetup): boolean;
/**
 * Digivolves `cardId` onto a [BT8-013 BetelGammamon] ([When Digivolving] ＜Blitz＞) for a
 * cost that leaves the opponent with 1 memory, accepts the Blitz offer, and attacks the player.
 */
export declare function blitzThroughCopiedGammamon(cardId: string): Promise<EngineSetup>;
/**
 * [RB1-005 Gammamon]'s inherited "+2000 DP" is inherited by the host once as a normal
 * inherited effect. Copying it again as an effect of the top card would double it.
 */
export declare function hostDpWithGammamonInheritedSource(stack: string[], hostCardId: string): Promise<number>;
//# sourceMappingURL=gammamonCopy.testSupport.d.ts.map