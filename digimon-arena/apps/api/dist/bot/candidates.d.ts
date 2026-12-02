import { type CardDefinition, type Intent } from "@aegis/shared";
import { type BotUnit, type BotView } from "./view.js";
/**
 * Candidate enumeration — the bot's answer to "what may I do right now?".
 *
 * The engine already projects the authoritative attack legality onto every permanent
 * (`canAttackPlayer` / `attackablePermanentIds`, resolved through the same combat
 * legality seam `applyIntent` uses), so attack candidates are read straight off state
 * and are legal by construction. Play and digivolve have no such projection, so those
 * are reconstructed here from the card data using the same predicates the engine's
 * validators use — printed evolution requirements, affordability against the memory
 * gauge, and the printed Option color requirement.
 *
 * A candidate the engine still rejects is not a correctness bug (an unmodelled
 * continuous restriction can forbid a play), so the policy blocklists a rejected key
 * for the rest of the turn and re-plans rather than stalling.
 */
export type CandidateKind = "attackPlayer" | "attackDigimon" | "dnaDigivolve" | "linkCard" | "digivolve" | "playDigimon" | "playTamer" | "playOption" | "activateEffect" | "endPhase";
export interface Candidate {
    kind: CandidateKind;
    /** Stable identity so a rejected candidate can be blocklisted for the turn. */
    key: string;
    intent: Intent;
    /** Memory this action moves off our side of the gauge. */
    cost: number;
    attacker?: BotUnit;
    target?: BotUnit;
    base?: BotUnit;
    definition?: CardDefinition;
    materials?: readonly BotUnit[];
}
/** Every action the bot may take in its own Main phase, including passing. */
export declare function enumerateMainPhaseCandidates(view: BotView): Candidate[];
export declare function attackCandidates(view: BotView): Candidate[];
/**
 * Memory cost to digivolve `evolvingId` onto `baseId`, or undefined when no legal path
 * exists. Prefers the printed EvoCost and falls back to an alternate requirement.
 *
 * An alternate path is skipped when it carries a NON-MEMORY condition the enumeration
 * cannot evaluate — a placement cost, a ＜Burst Digivolve＞ Tamer return, or a
 * digivolution-stack count gate on the base. Each of those is a separate legality check in
 * `digivolve.ts` that would reject the intent, and the memory cost alone does not describe
 * them. Skipping is the safe failure: the path is unavailable, never wrongly available.
 */
export declare function digivolveCost(evolvingId: string, baseId: string, options?: {
    inBreeding?: boolean;
    controlledUnits?: readonly BotUnit[];
}): number | undefined;
//# sourceMappingURL=candidates.d.ts.map