import type { EffectContext } from "../../EffectContext.js";
import type { ActionScope } from "../dispatch.js";
import type { Action, Scaling, Target } from "@aegis/shared";
/**
 * Exclude Options (including DUAL cards) from permanent-play selections.
 *
 * Only Digimon and Tamers are ever PLAYED; an Option card is USED (comprehensive rules
 * §6-4 vs §6-5), and no printed card says "play N ... Option card". A kind-less filter such
 * as BT21-098's "play 1 card with [Vemmon] in its text and a play cost of 6 or less"
 * therefore means Digimon and Tamers, but matched Options too because `kind` was the only
 * thing excluding them.
 *
 * An IR that genuinely means "use an Option" says so with `kind: ["Option"]`, which is the
 * same signal the play-vs-use split further down already reads. Naming Option keeps Option
 * cards in the pool — including alongside Digimon/Tamer, as EX12-077's "Digimon, Tamer, or
 * Option card" does — and the play-vs-use split routes each one. A DUAL card is kept only for
 * an Option-only target or a normalized mixed play/use picker; it always resolves as an Option.
 */
/**
 * Registry name for one PlayToken reference. The catalog sometimes carries the printed
 * token descriptor rather than the registry alias, so both spellings resolve here.
 */
export declare function tokenRegistryName(tokenRef: string | {
    name: string;
}): string;
/**
 * The tokens a PlayToken may still create. A token in play is a Digimon with that token's name
 * (Q1033), and cannot bypass the resolving player's play prohibitions. Under
 * `cannotPlaySameNameAsOwnDigimon`, a token whose name is already on your field
 * cannot be played — the same ban Q5224 applies to the play-from-zone route (BT23-013).
 */
export declare function playableTokenRefs<T extends string | {
    name: string;
}>(ctx: EffectContext, tokenRefs: readonly T[]): T[];
/** Drop play candidates this effect's same-name ban forbids; a no-op without the ban. */
export declare function candidatesAllowedBySameNameRestriction<T extends {
    cardId: string;
}>(ctx: EffectContext, candidates: readonly T[]): T[];
/** DUAL candidates that reach play-or-use resolve as Options, never as played Digimon. */
export declare function isEffectPlayProhibited(ctx: EffectContext, card: {
    cardId: string;
}): boolean;
export declare function playableCandidates<T extends {
    instanceId: string;
    cardId: string;
    hostPermanentId?: string;
    faceUp?: boolean;
}>(ctx: EffectContext, target: Target | undefined, candidates: readonly T[], chooseDualMode?: true): T[];
export declare function playCostScalingDelta(scaling: Scaling, factor: number): number;
export declare function ownStackPlayCandidates(ctx: EffectContext, target: Target): import("@aegis/shared").CardInstance[];
/**
 * Materialize a dynamic level ceiling before matching loose cards.
 *
 * Permanent matching evaluates `levelComparison.scaling` against live permanents,
 * but loose-card matching delegates to `definitionMatches`, which intentionally only
 * understands static filters. Play effects therefore need to turn the dynamic ceiling
 * into a static value before resolving hand/trash candidates (EX9-054).
 */
export declare function materializeLevelComparisonScaling(target: Target, factor: number): Target;
/**
 * Materialize a dynamic play-cost ceiling before matching loose cards.
 *
 * Same reason as `materializeLevelComparisonScaling`: `definitionMatches` only understands a
 * static `playCostLte`, so a `playCostLteScaling` ceiling must be folded into that value before
 * loose candidates are resolved. Both the optional-play preflight in `runAction` and the play
 * resolver below go through this helper so the gate and the resolution agree (BT19-100).
 */
export declare function materializePlayCostLteScaling(ctx: EffectContext, target: Target): Target;
/**
 * ＜Decode＞ plays from "that Digimon's digivolution cards" (CR 16-36-1). A Decode play whose
 * target names no host scope would otherwise pool every digivolution card the controller owns,
 * so scope it to the resolving source permanent unless the IR already scopes the host.
 */
export declare function applyDecodeHostScope(action: Extract<Action, {
    kind: "PlayWithoutCost";
}>, target: Target): Target;
export declare function applyPlayCostCeiling(ctx: EffectContext, action: Extract<Action, {
    kind: "PlayWithoutCost";
}>, target: Target): Target;
/** Apply a live DP ceiling modifier before loose-card candidate matching. */
export declare function applyPlayDpCeilingModifier(ctx: EffectContext, action: Extract<Action, {
    kind: "PlayWithoutCost";
}>, target: Target): Target;
export declare function runPlayAction(ctx: EffectContext, action: Action, scope: ActionScope): Promise<boolean>;
//# sourceMappingURL=play.d.ts.map