import type { CardDefinition, CardEffect, CompiledCard } from "@aegis/shared";
/**
 * Build a generic EffectModule from a compiled IR record. Each CardEffect is
 * turned into one engine Effect via the matching timing builder; the builder's
 * `resolve` runs the IR actions through the interpreter. Registered exactly like
 * a hand-written module.
 *
 * Effects whose every action is unsupported still register (so the gap is
 * exercised and logged at runtime); a `RawUnparsed`-only effect resolves to a
 * single `unsupported` call.
 */
/**
 * CR §16-41-1: ＜Training＞ IS an activated [Main] ability — "By suspending this Digimon
 * during the main phase, place the top card of your deck at the bottom of this Digimon's
 * digivolution cards." The compiler emits only the keyword marker (no actions), so the
 * activated effect is synthesized at registration for every card printing the keyword
 * (EX9-016 / EX9-037 / EX9-038 ...). Appended AFTER the compiled effects so existing
 * `${cardId}/ir-<timing>-<i>` keys keep their indices.
 */
export declare function trainingActivatedEffect(isBreeding?: boolean): CardEffect;
/**
 * ＜Engage＞ (CR §16-44): at the end of the controller's turn, this Digimon may attack.
 * Some hand-authored IR records expose the printed keyword only through root-level keyword
 * metadata (BT26-016/BT26-033), so registration must synthesize the activated effect just as
 * it does for other executable keyword markers.
 */
export declare function engageActivatedEffect(): CardEffect;
/** Printed or dynamically granted Vortex schedules an optional end-of-turn attack. */
export declare function vortexActivatedEffect(): CardEffect;
/** Printed Vortex cards with an authored end-turn attack need no synthesized copy. */
export declare function hasExplicitVortexEndOfTurnAttack(compiled: CompiledCard): boolean;
/** True when Engage is printed but no explicit end-of-turn attack already implements it. */
export declare function declaresUnimplementedEngageKeyword(compiled: CompiledCard): boolean;
/**
 * ＜Overclock ([Trait])＞ (CR §16-34): at the end of your turn, by deleting 1 of your Tokens
 * or 1 of your other [Trait] Digimon, this Digimon attacks a player without suspending. Most
 * cards compile the keyword to only a marker (a `GainKeyword` action or a `keywords` entry, no
 * actions), so the activated end-of-turn attack is synthesized here — mirroring the ＜Training＞
 * synthesis above. The delete cost's `allowTokens` lets a Token satisfy the trait gate
 * (source `IsToken || ContainsTraits(trait)`). Optional with `abortOnDecline` matches the
 * source `canNoSelect` (the player may decline to overclock).
 */
export declare function overclockActivatedEffect(trait: string): CardEffect;
/**
 * ＜Execute＞ (CR §16-38): "At the end of your turn, the Digimon with this keyword effect may
 * attack. At the end of the attack, this Digimon is deleted. This effect also allows for
 * attacking an opponent's unsuspended Digimon." Compiles to a bare keyword marker (no actions,
 * BT20-072), so the end-of-turn attack is synthesized here, mirroring
 * ＜Training＞/＜Overclock＞'s synthesis above:
 *   1. Grant self "may attack unsuspended" for JUST this attack (`forThisAttack` ->
 *      UntilEndAttack) — the keyword's own "also allows attacking an opponent's unsuspended
 *      Digimon" clause, read by combat legality's `canAttackUnsuspended`.
 *   2. An optional self-attack tagged with the Execute mechanic. Declining means no attack and
 *      therefore no end-of-attack deletion.
 *
 */
export declare function executeActivatedEffect(): CardEffect;
/**
 * True when a single "Counter"-trigger `CardEffect` entry is only the ＜Blast Digivolve＞/
 * ＜Blast DNA Digivolve＞ keyword marker, NOT a real, resolvable [Counter] effect — mirrors
 * ＜Execute＞'s two compile shapes below (`declaresExecuteKeyword`): either a printed-keyword
 * `keywords` entry with empty `actions` (BT14-014/AD1-005/BT19-050), or a self-targeted
 * `GainKeyword` action granting the keyword instead of leaving `actions` empty (EX5-053's
 * hand-written module, whose Counter entry has `keywords: []` but a real `GainKeyword`
 * action). Used by `timingForTrigger`'s "Counter" case to keep these OFF the real §11-3
 * Counter Timing window.
 */
export declare function isBlastDigivolveMarker(effect: CardEffect): boolean;
/**
 * True when a card's compiled IR declares the ＜Execute＞ keyword — as a printed-keyword
 * marker or a self-targeted `GainKeyword` action (mirrors ＜Training＞'s two compile shapes
 * above) — AND does not already carry an explicit `EndOfYourTurn` attack (a hand-authored
 * override; synthesizing again would declare a second attack).
 */
export declare function declaresExecuteKeyword(compiled: CompiledCard): boolean;
/**
 * The delete-cost trait for a card whose ＜Overclock＞ end-of-turn attack must be synthesized,
 * or undefined when nothing should be synthesized: the card must declare the keyword (as a
 * self-targeted `GainKeyword` action or a `keywords` marker) AND not already carry the explicit
 * `EndOfYourTurn` attack in its IR (EX7-030 / BT22-036 hand-author it — synthesizing again would
 * declare a second attack).
 */
export declare function synthesizedOverclockTrait(compiled: CompiledCard, definition: CardDefinition | undefined): string | undefined;
/**
 * Detect the "digivolve from hand onto a <color> Tamer as if it is a level N Digimon"
 * mechanic in a card's compiled IR and record it in the side registry. Current typed IR
 * carries the Tamer filter in a `Digivolve` action's `target.filter`; legacy records may use
 * `TamerOntoDigivolve` with `onto`. A printed fixed cost that differs from the level-N evo
 * cost is carried by `costOverride`.
 */
export declare function registerTamerOntoFromEffects(cardId: string, effects: readonly CardEffect[]): void;
/** True when a card's IR declares that DigiXros materials may come from the player's trash. */
export declare function allowsDigiXrosMaterialsFromTrash(cardId: string): boolean;
export declare function allowsExtraDigiXrosMaterials(cardId: string): boolean;
export declare function detectAllowDigiXrosMaterialsFromTrash(cardId: string, effects: readonly CardEffect[]): void;
/**
 * Detect the ＜Digisorption -N＞ keyword in a card's compiled IR and record the amount in the
 * side registry (see {@link registerDigisorption}). The keyword compiles to a `wouldDigivolve`
 * `reduceCost` Replacement carrying a `suspend` cost (BT2-050 / BT3-054 / BT3-056). The amount
 * is the Replacement's `amount` (the cost reduction). This is the SOURCE OF TRUTH the digivolve
 * cost path reads, since the card being digivolved into is in hand (its Static effects are not
 * active in the live ledger).
 */
export declare function registerDigisorptionFromEffects(cardId: string, effects: readonly CardEffect[]): void;
/** Register a field-only Digisorption opponent-suspend redirect declared in typed IR. */
export declare function registerDigisorptionRedirectorFromEffects(cardId: string, effects: readonly CardEffect[]): void;
/**
 * The compiled Static Replacement is metadata for an intrinsic "digivolve INTO this card from
 * hand" keyword. It must feed the side registry above, but must never stay live on the resulting
 * battle-area Digimon and discount a later evolution from that Digimon.
 */
export declare function isIntrinsicDigisorptionMarker(effect: CardEffect): boolean;
export declare function hasBlastDigivolveKeyword(cardId: string): boolean;
export declare function hasBlastDnaDigivolveKeyword(cardId: string): boolean;
export declare function registerBlastDigivolveFromEffects(cardId: string, effects: readonly CardEffect[]): void;
//# sourceMappingURL=keywords.d.ts.map