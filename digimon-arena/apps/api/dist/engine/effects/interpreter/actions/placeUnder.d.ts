import type { EffectContext } from "#api/engine/effects/context/effectContext";
import type { Action } from "@aegis/shared/effects/ir/actions/action";
/**
 * "Place [X] under <permanent>" / "place as the bottom digivolution card". The common
 * executable shape places filtered loose cards (from hand/trash) under the SOURCE
 * permanent. The self-placing shape ("place this card under 1 of your Digimon") is a
 * loud gap until the destination selection is modeled.
 */
export declare function runPlaceUnder(ctx: EffectContext, action: Extract<Action, {
    kind: "PlaceUnder";
}>): Promise<void>;
/**
 * Preflight the ordinary loose-card PlaceUnder shape before an optional confirmation is
 * published. Specialized shapes own different source/destination rules and keep their
 * existing resolver-specific handling.
 */
export declare function canAttemptPlaceUnder(ctx: EffectContext, action: Extract<Action, {
    kind: "PlaceUnder";
}>): boolean;
/**
 * "Trash the top/bottom digivolution card of <target>". Resolve the target permanents,
 * then for each take `amount` source cards from the top (last in `stack` — the card
 * directly beneath the top, which is the "top" digivolution card) or bottom (`stack`
 * front) and trash them via the trash verb (which can move a stack card to its owner's
 * trash). A permanent with no digivolution cards is unaffected.
 */
export declare function runTrashDigivolution(ctx: EffectContext, action: Extract<Action, {
    kind: "TrashDigivolution";
}>): Promise<boolean>;
//# sourceMappingURL=placeUnder.d.ts.map