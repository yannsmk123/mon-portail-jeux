import type { CompiledNodeRegistry } from "#api/engine/effects/interpreter/snapshot/CompiledNodeRegistry";
import type { EffectModule } from "../../EffectModule.js";
import type { CompiledCard } from "@aegis/shared";
export declare function irCardModule(cardId: string, compiled: CompiledCard, snapshotNodes?: CompiledNodeRegistry): EffectModule;
/**
 * Register a card from its compiled IR record via the existing registry. Returns
 * the module so callers can also reference it.
 *
 * Idempotent: a cardId already in the registry (reached via another import path —
 * the set barrel and the IR smoke-test entry both register the same generated cards,
 * and under Vitest's `isolate: false` test files share one module graph) returns the
 * existing module instead of re-registering. Card ids are unique by construction
 * mask a genuine conflict between two distinct IR cards. `registerCard` still throws
 * for a hand-written double-port that does not go through this bulk path.
 */
export declare function registerIrCard(cardId: string, compiled: CompiledCard): EffectModule;
//# sourceMappingURL=module.d.ts.map