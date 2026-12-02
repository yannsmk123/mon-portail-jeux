import type { EffectContext } from "../../EffectContext.js";
import type { Action, CardDefinition } from "@aegis/shared";
/** Whether a declared Link action currently has both legal material and a legal recipient. */
export declare function canAttemptLink(ctx: EffectContext, action: Extract<Action, {
    kind: "Link";
}>): boolean;
/** Whether a declared Mind Link currently has a legal source Tamer and recipient Digimon. */
export declare function canAttemptMindLink(ctx: EffectContext, action: Extract<Action, {
    kind: "MindLink";
}>): boolean;
/**
 * "Link N [X] from your hand or this Digimon's digivolution cards to this Digimon".
 * The cards to link are loose cards matching the target filter; they join the SOURCE
 * permanent's linked list.
 */
export declare function runLink(ctx: EffectContext, action: Extract<Action, {
    kind: "Link";
}>): Promise<void>;
/**
 * Printed link cost of a link card plus a signed `costDelta`, floored at 0. The base cost is
 * encoded in `CardDefinition.linkRequirement` as "Cost N" (e.g. "[Link] [Appmon] trait: Cost 1");
 * parseable "Cost N" is treated as cost 0.
 */
export declare function linkCostOf(def: CardDefinition, costDelta: number): number;
/**
 * ＜Mind Link＞ — relocate this Tamer permanent under a chosen Digimon as the bottom
 * digivolution card when that Digimon has no Tamer cards in its digivolution cards.
 */
export declare function runMindLink(ctx: EffectContext, action: Extract<Action, {
    kind: "MindLink";
}>): Promise<void>;
//# sourceMappingURL=link.d.ts.map