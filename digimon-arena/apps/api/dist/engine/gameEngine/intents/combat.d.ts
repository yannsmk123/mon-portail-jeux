import type { CounterChoice } from "@aegis/shared/protocol/CounterChoice";
import { type IntentResult, type Seat } from "@aegis/shared";
import { type AttackIntent, type RespondCounterIntent } from "../../actions/index.js";
import type { GameEngine } from "../../GameEngine.js";
/** Once memory has crossed, only a Rush attacker whose play crossed it may still attack. */
export declare function handleAttack(engine: GameEngine, seat: Seat, intent: AttackIntent): IntentResult;
/**
 * Route the respondCounter verb (subsystem: attack-and-block; §11-3 Counter
 * Timing). Validates synchronously for the immediate IntentResult; on success
 * runs the chosen [Counter] effect (if any) as a continuation, mirroring
 * handleActivateEffect — but unlike a turn-player verb, does NOT run
 * `checkTurnEndAfterVerb` (engine fires mid-attack, for the defending seat; the
 * sibling combat-decision verbs in combatDecisions.ts don't run it either).
 */
export declare function handleRespondCounter(engine: GameEngine, seat: Seat, intent: RespondCounterIntent): IntentResult;
/**
 * List `seat`'s currently-activatable [Counter] effects (§11-3-1), one entry per
 * (source instance, effect) pair. Mirrors `syncActivatableEffects` but scoped to
 * one (defending) seat and `EffectTiming.OnCounterTiming` rather than the turn
 * player and `ACTIVATE_TIMING`. Both battle-area Counter effects and explicit
 * `[Hand][Counter]` effects are eligible. Bound into `CombatController`'s
 * `counterEligible` hook so `runCounterWindow` can skip the round trip when nothing is eligible.
 */
export declare function counterEligibleSources(engine: GameEngine, seat: Seat): CounterChoice[];
export declare function blastDnaCounterChoices(engine: GameEngine, seat: Seat): import("../../actions/blastDnaDigivolve.js").BlastDnaChoice[];
//# sourceMappingURL=combat.d.ts.map