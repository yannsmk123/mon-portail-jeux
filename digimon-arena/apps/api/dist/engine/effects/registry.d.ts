import type { EffectModule } from "./EffectModule.js";
/**
 * Register a card's EffectModule. Each card file calls this as an import
 * side-effect (card-module contract). Throws on a duplicate cardId so a
 * double-port fails loudly at boot.
 *
 * @deprecated Use `registerIrCard(cardId, compiled)` for card implementations.
 * Keep this only for legacy handwritten modules, engine tests, and explicitly
 * justified internal seams.
 */
export declare function registerCard(module: EffectModule): void;
/** Look up a registered module by card id. */
export declare function getEffectModule(cardId: string): EffectModule | undefined;
/**
 * Remove a card's registration and return the prior module, if any. Test-only seam:
 * a test that installs a stand-in module for a real cardId can restore the original
 * afterward, keeping the shared registry correct under Vitest's `isolate: false`
 * (one module graph — and so one registry — reused across test files).
 */
export declare function unregisterCard(cardId: string): EffectModule | undefined;
/** Count of registered card modules (useful for a boot log / sanity check). */
export declare function registeredCardCount(): number;
/** All registered (cardId, module) pairs. Intended for test iteration only. */
export declare function allRegisteredModules(): ReadonlyMap<string, EffectModule>;
//# sourceMappingURL=registry.d.ts.map