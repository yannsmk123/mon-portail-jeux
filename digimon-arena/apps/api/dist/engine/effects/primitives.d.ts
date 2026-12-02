import type { Primitives } from "./EffectContext.js";
export { dnaDigivolveCostFor, matchingDnaDigivolveCost } from "./verbs/digivolveCost.js";
export { rootZoneOfLooseInstance } from "./verbs/looseInstances.js";
export type { CombatPort, MemoryPort, PrimitivesEngine, SelectionPort } from "./verbs/types.js";
import type { PrimitivesEngine } from "./verbs/types.js";
export type { Primitives };
export { ModifierLedger } from "./modifiers.js";
/**
 * Effect primitives (subsystem: effect-primitives; sources: documented behavior,
 * documented behavior, documented behavior).
 *
 * `createPrimitives(engine)` is the concrete, server-authoritative implementation of
 * the `Primitives` interface (EffectContext.ts) that card modules are written
 * against (card-module contract). Each verb is the direct analogue of an
 * source the effect runtime / the effect factory operation: it mutates the
 * authoritative GameState and emits the matching ServerEvent. This replaces the
 * `unimplementedPrimitives()` placeholder in context.ts (which threw for every verb).
 *
 * Design (consistent with the sibling action modules digivolve.ts / playCard.ts):
 *   - It depends on a narrow `PrimitivesEngine` PORT, not on the concrete GameEngine,
 *     so there is no import cycle and the primitives are unit-testable with a tiny
 *     fake engine. The real GameEngine builds one from its MemoryGauge, emitter,
 *     decision API, and permanent-id allocator.
 *   - Memory verbs delegate to the MemoryGauge (the single owner of memory math; it
 *     documents these exact entry points). Deletion / suspend / security movement
 *     reuse GameStateAccess (the established state-mutation helper) rather than
 *     re-deriving the same mutations. Duration-scoped verbs (modifyDP / grantPierce /
 *     changeEvoCost) use the ModifierLedger.
 *   - Verbs that require a player choice (which cards to take from a revealed/searched
 *     set, which hand cards to play) call the injected DecisionApi via the engine
 *     port; verbs with a fixed count (draw N, reveal top N) need no round trip
 *     (ARCHITECTURE.md section 5).
 *
 * platform-independent: no presentation component / coroutine / UI / animation / network transport. The source
 * `...AndProcessAccordingToResult` shape — perform the movement, then let the caller
 * branch on what was actually affected — is preserved by returning the affected
 * CardInstance[] / Permanent[] from each targeting verb.
 */
/**
 * Build the concrete Primitives bound to `engine`. The verbs live in `verbs/`, one
 * module per subject; this assembles them into the single object the effect
 * context's `fx` is set to.
 *
 * The modules call each other, so the whole set has to exist before any of it runs:
 * `pc.fx` is filled in with the finished object, and the forwarding aliases each
 * module declares read it at call time.
 */
export declare function createPrimitives(engine: PrimitivesEngine): Primitives;
//# sourceMappingURL=primitives.d.ts.map