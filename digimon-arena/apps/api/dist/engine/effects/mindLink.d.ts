import { type CardDefinition } from "@aegis/shared";
import type { Filter } from "@aegis/shared/effects/ir/filters/filter.js";
import type { CardInstance } from "@aegis/shared/schema/CardInstance.js";
import type { Permanent } from "@aegis/shared/schema/Permanent.js";
/**
 * Link target eligibility (KB Q4881): a card may be linked only if it carries the
 * <Link> mechanic. The prerequisite is structured — `CardDefinition.linkRequirement`
 * (e.g. "[Link] [Appmon] trait: Cost 1") — and is NOT mirrored into effectText, so
 * text scanning (textHasKeyword) cannot detect it. The guard reads the structured
 * authoritative semantics here.
 */
export declare function linkEligible(targetDef: CardDefinition): boolean;
/**
 * §17-1-3-2-6/§17-1-3-2-7's category gate, parsed from the printed
 * `CardDefinition.linkRequirement` header ("[Link] [Appmon] trait: Cost 1"). The
 * STRUCTURED `LinkRequirement[]` array on `CompiledCard` (packages/shared/src/effects/ir/requirements.ts)
 * exists but is populated only on the 2 hand-authored cards that reference it in an
 * effect body (BT25-045, EX10-029) — every AUTO-GENERATED card (BT21-009 among them,
 * the fixture this rule check is proven against) carries the requirement ONLY as this
 * flat string, so that array cannot be the source of truth for a check meant to cover
 * all ~70 real link cards. Every observed printed form (`node tools/kb/query.mjs rules
 * "link"` + a full scan of `cards.json.linkRequirement`) is one of four shapes:
 *   "[Link] [<Trait>] trait: Cost N"   -> trait
 *   "[Link] [<Name>] in text: Cost N"  -> name/trait/text union ("has X in its text")
 *   "[Link] [<Name>]: Cost N"          -> name
 *   "[Link] Lv.N or higher: Cost N"    -> level floor
 * The printed cost is enforced at declaration time (existing `canLinkToTargetPermanent`
 * / `linkCostOf` seams), not re-checked here — this gate only re-evaluates the CATEGORY
 * against the live host, which is what §17-1-3-2-6/§17-1-3-2-7 asks a rule-check sweep
 * to keep honest when the host's name or traits change after linking (EX13-031 rewriting
 * a Vulcanusmon into [Sukamon] must shed BT25-101's "[Link] [Vulcanusmon]" card).
 */
export declare function parseLinkCategory(req: string): {
    tokens: string[];
    match: "trait" | "name" | "text";
} | {
    minLevel: number;
} | undefined;
/** The live identity of a Digimon a link card is, or would be, plugged into. */
export interface LinkHost {
    definition: CardDefinition;
    /** Effective names, lowercased. An original-name rewrite replaces the printed name here. */
    names: readonly string[];
    /** Printed traits plus runtime trait grants. */
    traits: readonly string[];
}
/**
 * Whether a link card's printed `<Link>` category ("[Link] [Appmon] trait: Cost 1") admits
 * the host. Unparseable or missing requirements impose no category gate.
 */
export declare function linkCategoryAllowsHost(host: LinkHost, linkDef: CardDefinition): boolean;
/**
 * Base per-Digimon link limit (documented behavior `Permanent.LinkedMax` seeds `int Max = 1`,
 * documented behavior). Every active `<Link +N>` grant is summed on top of this base.
 */
export declare const BASE_LINK_MAX = 1;
/** What `linkMax` needs from the engine: the summed `<Link +N>` delta for a permanent. */
export interface LinkMaxDeps {
    linkMaxDelta: (permanentId: string) => number;
}
/**
 * A permanent's EFFECTIVE link limit: the base 1
 * plus the sum of every active `<Link +N>` grant whose continuous entry is keyed to this
 * permanent. A grant keyed
 * to a different permanent does not raise this one's limit. Server-authoritative: the cap
 * is derived here, never supplied by a client.
 */
export declare function linkMax(permanent: Permanent, deps: LinkMaxDeps): number;
/**
 * Dynamic recipient-eligibility for a link (documented behavior `CardSource.CanLinkToTargetPermanent`,
 * documented behavior): a permanent may RECEIVE a link card only when it is a non-token
 * Digimon that is not in the breeding area AND satisfies the link card's structured target
 * condition (`linkRequirement`, re-evaluated against current state, not printed text). The
 * runLink, so this predicate covers the dynamic `linkCondition.digimonCondition` gate.
 * Server-authoritative: an ineligible recipient is excluded from the offered set; a client
 * link intent against it is rejected by exclusion (never trusted — V4/V5).
 */
export declare function canLinkToTargetPermanent(recipient: Permanent, filter: Filter, matchesFilter: (permanent: Permanent, filter: Filter) => boolean, definitionOf: (card: CardInstance) => CardDefinition, allowBreedingRecipient?: boolean): boolean;
/** True when the permanent's digivolution stack contains a face-up Tamer card. */
export declare function hasTamerInDigivolutionStack(permanent: Permanent, definitionOf: (card: CardInstance) => CardDefinition): boolean;
/** Mind Link target guard: non-token Digimon with no Tamer in its digivolution cards. */
export declare function digimonEligibleForMindLink(permanent: Permanent, filter: Filter, matchesFilter: (permanent: Permanent, filter: Filter) => boolean, definitionOf: (card: CardInstance) => CardDefinition): boolean;
//# sourceMappingURL=mindLink.d.ts.map