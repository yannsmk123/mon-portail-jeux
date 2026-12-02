import { type PermanentSpec } from "../../engine/testkit/harness.js";
/**
 * Q: can a [Counter] effect be activated and then another one? A: no, only 1 [Counter]
 * effect can be activated during 1 attack.
 *
 * Seat 1 holds `counterCard` and a second Digimon with an eligible [Counter] effect. After
 * seat 1 activates `counterCard`'s [Counter], the other one can no longer be activated and
 * never resolves during that attack.
 */
export declare function expectOnlyOneCounterPerAttack(counterCard: PermanentSpec, otherCounterCard: PermanentSpec): Promise<void>;
//# sourceMappingURL=counterOnce.testSupport.d.ts.map