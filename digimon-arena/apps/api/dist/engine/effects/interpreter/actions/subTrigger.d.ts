import type { EffectContext, SubTriggerEventName } from "../../EffectContext.js";
import type { Action } from "@aegis/shared";
export declare const SUBTRIGGER_EVENT_MAP: Record<string, SubTriggerEventName | undefined>;
/**
 * Install a delayed/triggered sub-effect on the engine's sub-trigger bus. The body
 * runs the sub-effect's actions when the engine fires the matching event. A "raw"
 * event (one the parser could not classify) is a loud gap.
 */
export declare function runSubTrigger(ctx: EffectContext, action: Extract<Action, {
    kind: "SubTrigger";
}>): Promise<void>;
/**
 * Grant a triggered effect to a chosen permanent (CAP-C-16, BT21-077).
 *
 * Resolves the target permanent(s) from the action, then installs a SubTrigger watcher
 * anchored on EACH granted permanent so that "this Digimon" / controller scope inside the
 * `gainedActions` body resolve to the GRANTED permanent (not the granter). The watcher fires
 * when `gainedTrigger` matches a live SubTrigger bus event.
 *
 * Duration: `untilOpponentTurnEnd` expires at the end of the granted permanent's controller's
 * own turn (the granter's opponent's turn end = the OPPONENT Digimon owner's turn end).
 * The `expiresOnTurnEndOf` field on the watcher handles the sweep.
 *
 * "StartOfYourMainPhase" maps to `startOfYourMainPhase` via SUBTRIGGER_EVENT_MAP, which is
 * already fired by GameEngine at `OnStartMainPhase`. The `ownerMainPhaseGate` inside the
 * existing SubTrigger machinery restricts it to the granted permanent's owner's phase.
 */
export declare function runGainTriggeredEffect(ctx: EffectContext, action: Extract<Action, {
    kind: "GainTriggeredEffect";
}>): Promise<void>;
//# sourceMappingURL=subTrigger.d.ts.map