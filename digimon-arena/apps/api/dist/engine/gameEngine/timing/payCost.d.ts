import { type Permanent, type CardInstance, type Seat, type ZoneRef } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/** Pay-time effects of the breeding permanent: its top card's own and its sources' inherited ones. */
export declare function breedingPlayCostEffects(engine: GameEngine, seat: Seat): {
    effect: import("../../effects/Effect.js").Effect;
    source: import("../../effects/CardSource.js").CardSource;
}[];
/**
 * The pay-time interactive cost-reduction hook (subsystem: play-card / effect-framework). Fired
 * by the play action for the card being played WHILE IT IS STILL IN HAND, before memory is paid:
 * collect the played instance's `BeforePayCost` effects, resolve each through a single shared
 * EffectContext (so a `ReducePlayCost` action can run its OPTIONAL server-side payment — trash a
 * card / sacrifice a Digimon — and accumulate the earned delta on `ctx.playCostDelta`), then
 * return the FINAL cost floored at 0 (EX9-043 / BT25-076). The reduction is computed entirely
 * server-side — the client never supplies the delta (T-08-26 / T-08-27).
 *
 * This does NOT route through `runTiming`: that resolver narrates a triggered-effect stack and
 * cannot return a per-resolution value. The cost delta is a synchronous-within-await output of
 * the played card's own effects, so it is run directly against a focused context (mirroring the
 * `recomputeContinuousEffects` per-instance `resolve` loop), keeping the value observable.
 */
export declare function fireBeforePayCost(engine: GameEngine, instance: CardInstance, baseCost: number, useAsOption?: boolean, originZone?: ZoneRef, projectOnly?: boolean, simultaneousPlayCount?: number, reservedInstanceIds?: readonly string[]): Promise<number>;
/** Digivolution cards the played card's own "would be played" costs may trash by rule. */
export declare function wouldBePlayedRuleTrashMaterials(engine: GameEngine, instance: CardInstance): CardInstance[];
/** Resolve the in-hand half of BeforePayCost for an imminent digivolution. */
export declare function fireBeforeDigivolveCost(engine: GameEngine, instance: CardInstance, target: Permanent): Promise<void>;
/** Resolve the self clauses which open material zones before any DigiXros declaration (§7-2-2-2). */
export declare function prepareDigiXrosSelfCosts(engine: GameEngine, instance: CardInstance): Promise<void>;
/** The source top is committed by the clause, not an additional discounted DigiXros material. */
export declare function preparedDigiXrosMaterials(engine: GameEngine, instanceId: string): {
    allowsTrash: boolean;
    reservedInstanceIds: string[];
    ruleTrashMaterials: CardInstance[];
};
export declare function clearPreparedDigiXrosPlay(engine: GameEngine, instanceId: string): void;
/** Before preparation, only a genuinely payable printed clause may provisionally admit trash. */
export declare function conditionalDigiXrosTrashAllowed(engine: GameEngine, instance: CardInstance): boolean | undefined;
export declare function pendingDigiXrosSelfReduction(engine: GameEngine, instance: CardInstance): number;
/** Unknown independent cost effects still resolve authoritatively instead of a guessed affordability bound. */
export declare function hasOtherDigiXrosPlayCosts(engine: GameEngine, instance: CardInstance): boolean;
//# sourceMappingURL=payCost.d.ts.map