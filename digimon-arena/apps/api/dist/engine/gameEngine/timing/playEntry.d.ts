import { EffectTiming, Permanent, type Seat, type ZoneRef } from "@aegis/shared";
import { type CollectedEffect } from "../../effects/collect.js";
import type { TriggerInfo } from "../../effects/EffectContext.js";
import type { GameEngine } from "../../GameEngine.js";
/**
 * The entry windows one PLAY opens, as a single pool: the played card's own [On Play], the
 * board-wide enter-field window, and every armed `whenPlayed` watcher ("when you play a green
 * Tamer, draw 1"). Shared by every play seam (playCard, DigiXros, Assembly) so they sequence
 * identically. Only `OnPlay` carries the board-wide half; any other timing just fires scoped.
 *
 * The pool is snapshotted from the board as it is when the card ENTERS, which is when those
 * triggers are determined. The trailing bus resolves only that snapshot: a watcher gained
 * during engine play's windows did not exist when the event happened (BT13-013, Q2272).
 */
export declare function firePlayEntryWindows(engine: GameEngine, timing: EffectTiming, sourceInstanceId: string, scopedTrigger?: TriggerInfo, opts?: {
    deferWhenPlayed?: boolean;
    procedurePending?: readonly CollectedEffect[];
}): Promise<void>;
/**
 * Producer for the `triggerEnteredByEffect` gate (BT25-084): an EFFECT just played or
 * digivolved `instanceId` into the battle area, so fire that card's OWN [On Play] /
 * [When Digivolving] window with `enteredByEffect` set to its controller's seat. This
 * is also the seam that makes an effect-played Digimon's [On Play] fire AT ALL — the
 * effect-driven play/digivolve verbs (`playInstances` / `digivolveFromInstance` /
 * `dnaDigivolveInto`) previously placed the permanent without firing its entry window.
 * A MANUAL hard play/digivolve takes the play/digivolve action's own seam (no
 * `enteredByEffect`), so the by-effect gate stays false there.
 */
export declare function fireEnteredByEffectTiming(engine: GameEngine, timing: EffectTiming, instanceId: string, ownerSeat: Seat, opts?: {
    byEffect?: boolean;
    isDnaDigivolve?: boolean;
    digivolvedFromZone?: ZoneRef;
    baseWasDigimon?: boolean;
    previousDigivolutionLevel?: number;
    playedFromZone?: ZoneRef;
    digiXrosMaterialCount?: number;
    playedByEffectSourceCardId?: string;
    playedByDecode?: boolean;
    deferWhenPlayed?: boolean;
    procedurePending?: readonly CollectedEffect[];
}): Promise<void>;
/** Materialize filtered player-scoped named grants before a new permanent's On Play window. */
export declare function materializePlayerCustomEffects(engine: GameEngine, permanent: Permanent | undefined): void;
/** The `whenPlayed` payload for a played permanent: its subject id plus its printed level/cost. */
export declare function playedTrigger(engine: GameEngine, playedPermanentId: string | undefined): TriggerInfo | undefined;
/**
 * Re-activate one (or, with `chooseOne: false`, ALL) of a TARGET permanent's own effects at
 * the given timing(s) — generalized from EX3-065's original "activate 1 of that Digimon's
 * [On Play] effects" (`timings` defaults to `[OnPlay]`, matching EX3-065 exactly) to also
 * cover BT11-112 ("[When Digivolving] effects"), BT24-102 ("[On Play] or [When Digivolving]
 * effect" — a combined pool across both timings), BT22-092 ("[Main] effects", i.e.
 * `EffectTiming.OnDeclaration`), and BT15-041 ("activate the [When Digivolving] effects" —
 * plural: `chooseOne: false` runs every matching effect instead of picking one).
 *
 * A genuine re-fire of another card's timing effect (not a proxy): each chosen effect
 * resolves with the TARGET permanent's top card as source, so its actions belong to that
 * Digimon and its controller. Collects the target's non-security effects across every listed
 * timing; with 2+ candidates and `chooseOne`, asks the target's controller to pick exactly
 * one (KB Q3430/Q3431 for the OnPlay case).
 *
 * Returns whether an effect actually resolved (false when there were no eligible candidates,
 * or the chosen one's `canActivate` failed) — BT22-092's "if engine activated any effect, gain
 * 1 memory" reads engine result rather than assuming success.
 */
export declare function reactivateOnPlay(engine: GameEngine, permanentId: string, opts?: {
    timings?: EffectTiming[];
    chooseOne?: boolean;
    outsideTriggerWindow?: boolean;
    continueEffectAfterAttackDeclaration?: () => Promise<void>;
}): Promise<boolean>;
//# sourceMappingURL=playEntry.d.ts.map