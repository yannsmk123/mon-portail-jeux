import type { CardSource } from "../../CardSource.js";
import type { EffectContext } from "../../EffectContext.js";
import type { CardColor, CardDefinition, Condition, Filter, Permanent, Seat } from "@aegis/shared";
/**
 * Whether a card matching the trait `filter` is in the SOURCE permanent's digivolution stack
 * (BT7-024 "while a card with [Hybrid] in its traits is in this Digimon's digivolution cards").
 * Matches each stack card's definition against `filter.nameOrTrait` via the shared
 * `matchNameOrTrait` (Form ∪ Attribute ∪ Type union). On a post-deletion timing window the
 * source permanent is already gone; use the deletion snapshot's stack instance ids and the
 * owner's trash to recover the same stack facts (P-145's conditional On Deletion). Returns
 * false when no live/source snapshot or trait filter is available.
 */
export declare function selfStackMatchesTrait(ctx: EffectContext, filter: Filter | undefined): boolean;
/**
 * Whether the SOURCE permanent's TOP card's trait union (Form ∪ Attribute ∪ Type) matches the
 * trait token(s) in `filter.nameOrTrait` (EX12-004 "this Digimon with the [TB] trait"). Only the
 * top card is checked — the permanent's live identity, not its digivolution stack. Returns false
 * when there is no source permanent (off-field) or no filter (conservative; we never invent a gate).
 */
export declare function selfTopMatchesTrait(ctx: EffectContext, filter: Filter | undefined): boolean;
/**
 * Whether the SOURCE permanent's (the inherited host's) TOP card carries the text token(s) in
 * against the union via the shared `matchNameOrTrait`. Returns false when there is no source
 * permanent (off-field) or no filter (conservative; we never invent a gate).
 *
 * The TOP card only, deliberately: comprehensive.md §4-23-2 states that a Digimon does NOT gain a
 * digivolution card's text, and gives exactly this shape as its example — "A Digimon won't gain
 * the <Save> text from a digivolution card whose inherited effect reads '[Your Turn] While this
 * Digimon has <Save> in its text, it gets +2000 DP.'" Reading the whole stack here would make
 * BT17-034's and BT17-036's inherited "[Pulsemon] in its text" gates self-satisfying, since each
 * card names [Pulsemon] in its own digivolution requirement.
 */
export declare function selfTopMatchesText(ctx: EffectContext, filter: Filter | undefined): boolean;
export declare function sourceTopDefinition(ctx: EffectContext): CardDefinition | undefined;
export declare function compareNumber(actual: number, op: Condition["op"] | undefined, expected: number): boolean;
export declare function permanentStackHasSameLevelCards(ctx: EffectContext, permanent: Permanent, minCount: number): boolean;
export declare function sourceStackHasSameLevelCards(ctx: EffectContext, minCount: number): boolean;
/**
 * Resolve a filter's controller scope to concrete seats relative to the source. Uses
 * the explicit `controller` when set; otherwise falls back to the runtime-only
 * `controllerDefault` hint (the prose default for an un-possessived target) so seat
 * enumeration still narrows even though the structural signature carried no owner
 * predicate. An unset/`any` scope spans both seats.
 */
export declare function seatsForController(ctx: EffectContext, filter: Filter): Seat[];
/**
 * Colors of every Digimon the effect's controller has on the field (battle area and breeding
 * area), used by `sharesColorWithControllersFieldDigimon`. Reads live (granted) colors where the
 * engine exposes them, so a color-changed Digimon counts as the color it currently is.
 */
export declare function controllersFieldDigimonColors(ctx: EffectContext): Set<CardColor>;
/**
 * `permanentMatchesFilter` with the permanent's top card read as `definition`: a Tamer that
 * digivolves "as if it is a level N Digimon" is matched as that Digimon (KB Q1157).
 */
export declare function permanentMatchesFilterAs(ctx: EffectContext, permanent: Permanent, filter: Filter, source: CardSource, definition: CardDefinition): boolean;
export declare function permanentMatchesFilter(ctx: EffectContext, permanent: Permanent, filter: Filter, source: CardSource, opts?: {
    allowPendingRotationHost?: boolean;
}): boolean;
/**
 * True when `permanent` is immune to effects from `source` (Comprehensive Rules
 * §15-15-5: "isn't affected by effects" grants — BT19-089's Option-sourced immunity,
 * BT16-063's Digimon-sourced immunity, and CAP-C-06's blanket opponent immunity). A
 * controller's own effects are blocked only by immunities not scoped to the opponent's
 * effects (LM-020's declared category, Q2657).
 */
export declare function isPermanentUnaffectable(ctx: EffectContext, source: CardSource, permanent: Permanent, relevantSourceKinds: readonly string[]): boolean;
//# sourceMappingURL=permanent.d.ts.map