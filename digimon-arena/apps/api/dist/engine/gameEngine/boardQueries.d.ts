import { type CardInstance, type GameState, type Permanent } from "@aegis/shared";
import type { ContinuousEffectLedger } from "../effects/continuous.js";
import { type LinkHost } from "../effects/mindLink.js";
export { parseLinkCategory } from "../effects/mindLink.js";
/** All battle-area permanents across both players (top-card present). */
export declare function battleAreaPermanents(state: GameState): Permanent[];
/** Each player's breeding-slot permanent with a top card present (at most one per player). */
export declare function breedingPermanents(state: GameState): Permanent[];
/**
 * All field permanents with a top card — battle area (both players) plus each player's
 * breeding slot (CR §3-4-4: the field is divided into the breeding area and the battle
 * area). Used by the face-down-top-card sweep (§17-1-3-2-4), which is a whole-field
 * condition, not battle-area-only.
 */
export declare function fieldPermanents(state: GameState): Permanent[];
/**
 * A field permanent's top card counts as a Digimon for rule purposes: CR §4-2-1 "Digi-Egg
 * cards and Digimon cards placed on the field are treated as Digimon."
 */
export declare function isDigimonOrDigiEgg(permanent: Permanent): boolean;
/** A permanent's live link identity: its top card with name rewrites and trait grants applied. */
export declare function linkHostOf(continuous: ContinuousEffectLedger, permanent: Permanent): LinkHost | undefined;
/**
 * §17-1-3-2-6/§17-1-3-2-7 — whether a linked card's own printed `<Link>` category
 * requirement is satisfied by its live host's CURRENT identity. A card with no
 * `linkRequirement` at all, or one whose printed header this engine can't parse into a
 * category, carries nothing to violate (conservative: never invents a gate from an
 * unrecognized shape).
 */
export declare function linkRequirementSatisfied(host: LinkHost, linkedCard: CardInstance): boolean;
//# sourceMappingURL=boardQueries.d.ts.map