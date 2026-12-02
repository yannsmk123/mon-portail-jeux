import type { GameEngine } from "../GameEngine.js";
import type { CombatHooks } from "../combat/types.js";
/**
 * The combat controller's hook seam: everything CombatController calls back into the engine
 * for. Built once in the constructor, BEFORE `engine.combat` exists -- every hook is an
 * arrow read at call time, so a hook that reaches `engine.combat` is still correct.
 */
export declare function buildCombatHooks(engine: GameEngine): CombatHooks;
//# sourceMappingURL=combatHooks.d.ts.map