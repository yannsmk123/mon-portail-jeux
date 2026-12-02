import { Permanent, type CardInstance, type Seat } from "@aegis/shared";
import type { CardSource } from "../../effects/CardSource.js";
import type { Effect } from "../../effects/Effect.js";
import type { EffectContext } from "../../effects/EffectContext.js";
import type { GameEngine } from "../../GameEngine.js";
/** A detached payment target must never reparent the live card out of its hand schema. */
export declare function pendingPlayTarget(instance: CardInstance, source: CardSource, useAsOption?: boolean): Permanent;
/**
 * Read-only hand-use-cost projection for card filters such as LM-023's Q5516 clause.
 * It mirrors only automatic card-local would-be-played reducers; paid/optional reducers remain
 * unknown until the actual payment window and must not be assumed or consumed by targeting.
 */
export declare function projectLooseUseCost(engine: GameEngine, instanceId: string, controllerSeat: Seat): number | undefined;
/**
 * The cost a card has while it sits in its owner's hand: the printed cost minus only the self
 * reducers that apply continuously in hand. "When you would use this card" reductions change
 * only the cost paid, so exact-cost filters must not see them (KB BT2-099 Q1501).
 */
export declare function projectInHandCost(engine: GameEngine, instanceId: string, controllerSeat: Seat): number | undefined;
/** Battle-area effects that react while their controller would play/use another card. */
export declare function residentPlayCostEffects(engine: GameEngine, seat: Seat): Array<{
    effect: Effect;
    source: CardSource;
}>;
/**
 * Battle-area permanents the playing seat controls that carry a VERIFIED cross-permanent play-cost
 * reducer matching the card being played. BT10-093 handles Lv.4+ [Bagra Army] Digimon; EX3-040
 * handles green Digimon by suspending the Parasaurmon carrying the effect.
 * These reducers live on a watcher, not the played card, so `wouldBePlayedSelfReducersFor` (keyed
 * on the played card's own id) does not cover them. The accepted card IDs are explicit because
 * generated cross-card Replacement IR can omit decisive source/subject identity.
 */
export declare function crossPermanentPlayReducerWatchers(engine: GameEngine, instance: CardInstance, seat: Seat, simultaneousPlayCount?: number, useAsOption?: boolean): Permanent[];
/**
 * Run each verified cross-permanent reducer. Decisions use the watcher's own context so the UI
 * attributes the printed clause to the permanent providing the reduction, not the card in hand.
 */
export declare function runCrossPermanentPlayReducers(engine: GameEngine, instance: CardInstance, ctx: EffectContext, watchers: Permanent[]): Promise<void>;
//# sourceMappingURL=playReducers.d.ts.map