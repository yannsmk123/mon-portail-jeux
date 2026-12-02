import type { CompiledCard, CompiledEffects } from "./ir/card.js";
import type { AppFusionRequirement, AssemblyRequirement, DnaDigivolveRequirement } from "./ir/requirements/fusion.js";
import type { BaseGrantedDigivolve, DigivolutionRequirement } from "./ir/requirements/digivolve.js";
import type { DigiXrosRequirement } from "./ir/requirements/xrosLink.js";
/** Runtime effect records keyed by card id. Card modules remain authoritative. */
export declare const compiledEffects: CompiledEffects;
/** Compiled records whose complete hand-authored runtime modules normalize stale residual metadata. */
export declare const HAND_AUTHORED_COVERAGE_OVERRIDES: ReadonlySet<string>;
/** BT26 is hand-authored while generated effect records are absent. */
export declare const ASSEMBLY_REQUIREMENT_OVERRIDES: Record<string, AssemblyRequirement[]>;
/** BT26 App Fusion headers are absent from the historical compiled effects artifact. */
export declare const APP_FUSION_REQUIREMENT_OVERRIDES: Record<string, AppFusionRequirement[]>;
/** Look up the compiled IR record for a card id, or undefined when absent. */
export declare function getCompiledCard(cardId: string): CompiledCard | undefined;
/**
 * Hand-authored DNA requirements missing from the historical aggregate. BT8-015's card-data
 * text starts at [When Digivolving] and omits its printed DNA header, while its audited runtime
 * module correctly carries the red Lv.4 + yellow Lv.4 recipe. An override REPLACES the compiled
 * record, so a stale entry here silently hides a corrected card module: prefer the module.
 * This shared override keeps server cost validation/payment and client material highlighting on
 * one source of truth.
 */
export declare const DNA_DIGIVOLUTION_REQUIREMENT_OVERRIDES: Record<string, DnaDigivolveRequirement[]>;
export declare function dnaDigivolutionRequirementsFor(cardId: string): DnaDigivolveRequirement[];
/**
 * Hand-authored alternate-digivolution-requirement overrides, keyed by the EVOLVING card id.
 * When present, the list REPLACES the requirement the generator compiled into effects.json:
 * the compiler can't express the Tamer-base gate (`baseIsTamer`) or the non-memory
 * `placementCost` some alternate paths need, and its gateless `{cost, isAlternate}` would
 * over-match every base. Kept in @aegis/shared so the SERVER (digivolve legality + cost) and
 * the CLIENT (digivolve-target highlighting + cost labels) read ONE source of truth.
 */
export declare const ALTERNATE_DIGIVOLUTION_OVERRIDES: Record<string, DigivolutionRequirement[]>;
/**
 * The alternate digivolution requirements for a card: the hand-authored override when one
 * exists, else the committed declarative entry, else the compiled card effect.
 * Shared by the server's digivolve legality/cost path and the client's target-highlighting/
 * cost-label projections.
 */
export declare function digivolutionRequirementsFor(cardId: string): DigivolutionRequirement[] | undefined;
export interface TamerOntoDigivolveSpec {
    asLevel: number;
    baseColors?: DigivolutionRequirement["baseColors"];
    costOverride?: number;
}
/**
 * The executable details for a card that may digivolve from hand onto one of your <color>
 * Tamers as if the Tamer is a level-N Digimon (Frontier hybrids: BT4-025, BT17-012, ...), or
 * undefined when the card has no such path. Derived from compiled IR: current modules put the
 * Tamer filter in a `Digivolve` action's `target.filter`; legacy records may carry it in a
 * `TamerOntoDigivolve` action's `onto`. Kept in
 * @aegis/shared so the SERVER (digivolve legality/cost) and the CLIENT (target highlighting +
 * cost labels) can share the level, allowed Tamer colors, and any printed fixed cost. For such
 * cards the compiled `digivolutionRequirement` is a
 * STALE gateless/`baseIsTamer`-only entry to be ignored in favor of this derived path (plus any
 * SPECIFIC named requirement the card also prints, e.g. `[Takuya Kanbara]: Cost 2`).
 */
export declare function tamerOntoDigivolveSpec(cardId: string): TamerOntoDigivolveSpec | undefined;
/** The "as if level N" part of {@link tamerOntoDigivolveSpec}. */
export declare function tamerOntoDigivolveLevel(cardId: string): number | undefined;
/**
 * Base-GRANTED digivolution paths, keyed by the BASE card id (the Digimon in play that grants the
 * == self` PermanentCondition and a `cardCondition` gating the evolving card; the English text
 * drops the line and the model is keyed by the evolving card, so the data is authored here from the
 * target-highlighting so both agree. See {@link BaseGrantedDigivolve}.
 */
export declare const BASE_GRANTED_DIGIVOLVE: Record<string, BaseGrantedDigivolve[]>;
/** The base-granted digivolution paths a card in play offers, or undefined when it grants none. */
export declare function baseGrantedDigivolveFor(cardId: string): BaseGrantedDigivolve[] | undefined;
/**
 * Hand-authored DigiXros-requirement overrides, keyed by the played card id. The compiler captures
 * a slot's label verbatim as a single name token ("Blue MetalGreymon"), so a slot that is really
 * "name contains MetalGreymon AND color Blue" cannot be expressed by the generated token alone; the
 * override splits it into `names` + `colors`. Kept in @aegis/shared so the SERVER (DigiXros legality
 * + cost) and CLIENT (material highlighting) read ONE source of truth.
 */
export declare const DIGIXROS_REQUIREMENT_OVERRIDES: Record<string, DigiXrosRequirement[]>;
/**
 * Intrinsic conditional trash-source allowances printed on DigiXros cards.
 * The value lists every Digimon name the controller may have while the allowance
 * remains active; an empty battle area also satisfies the condition (Q6014).
 */
export declare const DIGIXROS_TRASH_NAME_ALLOWANCES: Readonly<Record<string, readonly string[]>>;
export declare function digiXrosTrashNameAllowanceFor(cardId: string): readonly string[] | undefined;
/** Unconditional self allowances, such as Mervamon's, need no Tamer or replacement cost. */
export declare function digiXrosAllowsTrashWithoutCostFor(cardId: string): boolean;
/**
 * The DigiXros requirement(s) for a played card: the hand-authored override when one exists,
 * otherwise whatever the compiler emitted. Read by the server's DigiXros play subsystem and the
 * client's material-highlighting projection.
 */
export declare function digiXrosRequirementFor(cardId: string): DigiXrosRequirement[] | undefined;
/**
 * The Assembly requirement(s) for a played card (§7-3): whatever the compiler emitted from the
 * card's "[Assembly -N] <materials>" header. Read by the server's Assembly play subsystem
 * (apps/api/src/engine/actions/assembly.ts) and (eventually) the client's material-highlighting
 * projection. Mirrors `digiXrosRequirementFor`, including hand-authored recipes for BT26.
 */
export declare function assemblyRequirementFor(cardId: string): AssemblyRequirement[] | undefined;
/**
 * App-Fusion legality: can the battle-area Digimon described by `fusingNames` (its top card
 * name followed by its linked-card names) app fuse INTO the fusion-target card `targetCardId`?
 *
 * produced by `the effect factory.AddAppfuseMethodByName(names, cost)`:
 *   - `digimonCondition`: the permanent's top card matches one required name AND a linked card
 *     matches a DIFFERENT required name.
 *   - `linkedCondition`: a linked card matches one required name AND the top card matches a
 *     different required name.
 * Both reduce to "the top card plus the linked cards collectively cover >= 2 DISTINCT names
 * from the target's `appFusionRequirement.names`, including the top card". Returns the
 * app-fusion cost when legal, or `undefined` when the target has no app-fusion requirement
 * or the fusing Digimon does not satisfy it.
 *
 * `topNames` contains the host's current exact names, including active aliases. Linked
 * cards supply their own names; case normalization does not permit substring matches.
 * `topName` remains supported for existing callers with a single host name.
 */
export declare function appFusionCostFor(targetCardId: string, fusingNames: {
    topName?: string;
    topNames?: readonly string[];
    linkedNames: readonly string[];
}): number | undefined;
/** A paid would-be-played clause changes the material zones; the API must resolve it before selection. */
export declare function digiXrosRequiresPreparationFor(cardId: string): boolean;
//# sourceMappingURL=data.d.ts.map