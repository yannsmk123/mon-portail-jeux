import type { ResolutionDependencySnapshot } from "#api/engine/effects/resolution/ResolutionDependencySnapshot";
import { type CardDefinition, type CardInstance, type Permanent } from "@aegis/shared";
import { type IntentRouterDeps } from "../intentRouter.js";
import { type ActivateEffectDeps } from "../actions/activateEffect.js";
import { type ResolutionDeps } from "../effects/index.js";
import type { CollectedEffect } from "../effects/collect.js";
import { type TurnFlowHooks } from "../TurnStateMachine.js";
import { type BreedingDeps } from "../actions/breeding.js";
import { type DigivolveDeps, type PlayCardDeps, type DigiXrosDeps, type AssemblyDeps, type AttackDeps, type BlockDeps, type CombatDecisionDeps, type LinkCardDeps, type DnaDigivolveDeps, type RespondCounterDeps } from "../actions/index.js";
import type { GameEngine } from "../GameEngine.js";
/**
 * Engine-side dependencies for the stack resolver. `listCandidate` defaults to the
 * full candidate-zone enumeration ({@link listCandidateInstances}); a caller may
 * narrow it (e.g. fireTimingForInstance scopes to the one played card). `ruleProcess`
 * is the state-based-action fixpoint ({@link ruleProcess}); the resolver calls it
 */
export declare function resolutionDeps(engine: GameEngine, listCandidate?: () => readonly CardInstance[], opts?: {
    outermost?: boolean;
    extraPending?: readonly CollectedEffect[];
    excludeNestedPending?: ReadonlySet<CollectedEffect>;
    /** Shared with specialized checkpoints that replace the ordinary collector. */
    reactionPending?: CollectedEffect[];
    runtimeState?: ResolutionDependencySnapshot;
}): ResolutionDeps;
/** Dependencies the breeding verbs need (subsystem: deck-and-setup / breeding). */
export declare function breedingDeps(engine: GameEngine): BreedingDeps;
/**
 * Assemble the side-effect dependencies the digivolve action needs (subsystem:
 * digivolve). Memory math is delegated to the shared MemoryGauge (its single
 * owner); draw uses the interim draw primitive; the When Digivolving timing is
 * fired through the effect stack; narration is forwarded to the room.
 */
export declare function digivolveDeps(engine: GameEngine): DigivolveDeps;
/**
 * Assemble the side-effect dependencies the play-card action needs (subsystem:
 * play-card). Memory math is delegated to the shared MemoryGauge (its single
 * owner, identical binding to digivolve); the On Play / option timing is fired
 * through the effect stack scoped to the played instance; permanent ids come from
 * the engine's allocator; narration is forwarded to the room.
 */
export declare function playCardDeps(engine: GameEngine): PlayCardDeps;
/**
 * Dependencies the attack verb needs (subsystem: attack-and-block). The shared
 * state-access layer and the single CombatController instance back it; a fatal
 * error from the async combat continuation is surfaced to the room as an
 * actionRejected entry rather than an unhandled rejection.
 */
export declare function attackDeps(engine: GameEngine): AttackDeps;
/** Dependencies the block verbs need (subsystem: attack-and-block). */
export declare function blockDeps(engine: GameEngine): BlockDeps;
export declare function combatDecisionDeps(engine: GameEngine): CombatDecisionDeps;
/** Assemble the non-combat verb router's dependencies (subsystem: intent-protocol-and-room). */
export declare function intentRouterDeps(engine: GameEngine): IntentRouterDeps;
/** Dependencies the respondCounter verb needs (subsystem: attack-and-block). */
export declare function respondCounterDeps(engine: GameEngine): RespondCounterDeps;
/** Dependencies the activateEffect verb needs (subsystem: intent-protocol-and-room). */
export declare function activateEffectDeps(engine: GameEngine): ActivateEffectDeps;
/**
 * Side-effect dependencies for the DigiXros play subsystem. Memory math is the shared gauge
 * (identical to playCard / digivolve); placement and suspension are delegated to the canonical
 * primitives; On Play fires through the effect stack scoped to the played instance, plus the
 * board-wide OnEnterFieldAnyone / whenPlayed seams (mirroring playCardDeps.fireTiming).
 */
export declare function digiXrosDeps(engine: GameEngine): DigiXrosDeps;
/**
 * Side-effect dependencies for the Assembly play subsystem (§7-3). Memory math is the shared
 * gauge (identical to playCard / DigiXros / digivolve); placement is delegated to the
 * `placePlayMaterialsUnder` primitive; On Play fires through the effect stack scoped to the played instance,
 * plus the board-wide OnEnterFieldAnyone / whenPlayed seams (mirroring digiXrosDeps.fireTiming).
 */
export declare function assemblyDeps(engine: GameEngine): AssemblyDeps;
/**
 * Dependencies the linkCard verb needs (subsystem: link). The memory gauge is the
 * same seam digivolve uses; `linkRequirementSatisfied` reuses engine engine's own
 * §17-1-3-2-6/7 rule-check predicate so declaration-time legality and the ongoing
 * sweep can never disagree; `link` delegates the actual plug-in to the existing
 * Link primitive (effects/primitives.ts).
 */
export declare function linkCardDeps(engine: GameEngine): LinkCardDeps;
/** A field DNA material as its current colors, DNA level and names present it (CR 8-2). */
export declare function effectiveDnaMaterialDefinition(engine: GameEngine, material: Permanent, result: CardDefinition): CardDefinition;
/** Main DNA requires printed DNA requirements; effect-driven DNA keeps its separate cost rules. */
export declare function dnaDigivolveDeps(engine: GameEngine): DnaDigivolveDeps;
/**
 * Adapt the engine's capabilities to the turn-phase state machine's narrow port
 * (subsystem: turn-phase-state-machine). The machine itself is fully implemented;
 * the dependencies it calls are filled in as their subsystems land.
 */
export declare function buildTurnFlowHooks(engine: GameEngine): TurnFlowHooks;
//# sourceMappingURL=actionDeps.d.ts.map