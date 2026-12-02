import { CardInstance } from "@aegis/shared";
import type { GameState, PlayerState, Seat, ZoneRef } from "@aegis/shared";
import type { SubTriggerInstall } from "../EffectContext.js";
import type { SubTriggerRootZone } from "../subtriggers.js";
/**
 * Finding, reading and removing a loose card instance — one that sits in a hand,
 * deck, trash, security stack, digivolution stack or link list rather than being a
 * permanent of its own. Every function here reads `GameState` directly and closes
 * over nothing.
 */
export interface LocatedInZone {
    owner: PlayerState;
    index: number;
}
/** Find a card instance in any player's hand. */
export declare function locateInHand(state: GameState, instanceId: string): LocatedInZone | undefined;
/** Find a card instance in any player's security stack. */
export declare function locateInSecurity(state: GameState, instanceId: string): LocatedInZone | undefined;
/**
 * Remove a "loose" card instance (in hand, security, deck, trash, or as a permanent's
 * digivolution-stack / linked card — NOT a permanent's top card) from wherever it
 * sits and return it. Returns undefined when not found or when the instance is a
 * permanent's top card (those move only via delete/bounce of the whole permanent).
 *
 * `includeTrash` (default true) lets effects pull a card OUT of the trash ("play 1 [X]
 * from your trash"). The one verb that must NOT pull from trash is `trash` itself (it
 * moves cards INTO trash), so it passes `false`; every other caller wants the full set.
 */
export declare function removeLooseInstance(state: GameState, instanceId: string, includeTrash?: boolean, hostPermanentId?: string): CardInstance | undefined;
/**
 * Read a "loose" card instance (in hand, security, deck, trash, or as a permanent's
 * digivolution-stack / linked card — NOT a permanent's top card) WITHOUT removing it.
 * Used to inspect a card's definition (kind/cost) before deciding to play it.
 */
export type LooseInstanceLocation = {
    card: CardInstance;
    ownerSeat: Seat;
    zone: "checked" | "resolvingOption" | "hand" | "security" | "deck" | "trash" | "stack" | "linked";
};
export declare function locateLooseInstance(state: GameState, instanceId: string): LooseInstanceLocation | undefined;
export declare function peekLooseInstance(state: GameState, instanceId: string): CardInstance | undefined;
/**
 * The root zone `instanceId` sits in right now, restricted to the three a permanent-less
 * effect source can act from: trash, hand, or FACE-UP security (a face-down security card
 * shows no effect at all). Undefined for a card in any other zone or in none (a resolving
 * Option, §9-1-4).
 */
export declare function rootZoneOfLooseInstance(state: GameState, instanceId: string): SubTriggerRootZone | undefined;
/**
 * Record the install-time root zone of a watcher anchored ONLY by a loose CardInstance, so the
 * engine can drop it once that card moves (CR §15-4-4-3; KB Q2671, Q2805).
 *
 * Restricted to CONTINUOUS installs, which is the whole of the residency-gated family: a
 * `{Trash}` / `[Your Turn]` / `[All Turns]` clause on a permanent-less card is re-derived by
 * every continuous recompute, and Q5728 says such an effect "can't be triggered or activated in
 * areas other than the trash" — the watcher IS the pending trigger, so the zone gates it.
 *
 * A NON-continuous install is the opposite case: a one-shot consequence armed by an effect that
 * has ALREADY activated, which Q2671's "pending activation" wording does not reach. BT6-111 and
 * BT23-028 are the shape — a `[Security]` effect activates during the security check and arms
 * `whenSecurityBattleEnded`; by the time it fires, the card has legitimately moved to the trash
 * (Q1495: "it activates at the end of the battle, regardless of outcome"), and several such
 * bodies then play that very card FROM the trash. Zone-checking those would cancel the effect
 * for doing exactly what it says. Same reasoning as the deferred security-removal reactions
 * (Q2611/Q2629).
 *
 * A watcher that also has a permanent anchor is already governed by `dropPermanent`, and one
 * whose source is in no nameable zone keeps the previous unchecked lifecycle.
 */
export declare function looseSourceRootZone(state: GameState, sub: SubTriggerInstall): {
    sourceRootZone?: SubTriggerRootZone;
} | undefined;
/** The loose zone that currently contains `instanceId`, if it is in a zone we can name. */
export declare function looseZoneOfInstance(state: GameState, instanceId: string): ZoneRef | undefined;
/** The owner seat of a loose instance (where it currently sits), or undefined. */
export declare function ownerSeatOfLoose(state: GameState, instanceId: string): Seat | undefined;
/**
 * If `instanceId` currently sits as a LINK card (in some permanent's `linked` list — battle
 * area or the breeding slot, per Comprehensive Rules §3-4-4 "the field is divided into the
 * breeding area and the battle area"), return that host permanent's id; otherwise undefined.
 * Read by the `trash` verb to fire whenLinkTrashed only for a genuine link-card trash (a
 * digivolution-stack card or a loose hand/trash card yields undefined).
 */
export declare function hostOfLinkedInstance(state: GameState, instanceId: string): string | undefined;
/**
 * The field permanent (battle area or breeding slot — §3-4-4) whose DIGIVOLUTION STACK
 * contains `instanceId` (its host), with the stacked card's cardId — used to fire
 * onDigivolutionCardReturnToDeckBottom for the host's watcher. Only a stack card (not a top
 * card) qualifies; undefined when the instance is elsewhere.
 */
export declare function hostOfStackInstance(state: GameState, instanceId: string): {
    hostPermanentId: string;
    cardId: string;
} | undefined;
/**
 * The memory cost by which `evolving` may digivolve onto a base card `base`, per the
 * printed EvoCost requirement (base includes the required color and is at most the
 * required level). Returns the matching entry's memoryCost, or undefined when no
 * printed requirement is satisfied.
 *
 * Delegates to the single shared `cardData.matchingEvoCost` so the color+level test —
 * including the Q4242 level-less-base rejection — has ONE source of truth across the
 * effect-driven digivolve path here and the player-action digivolve path in cardData.
 * `cardData` is the engine's pure static-data window (no digivolve-subsystem dependency).
 */
export declare function overflowOriginInstanceIds(state: GameState): Set<string>;
/**
 * Collect the card instances to move when `instanceId` is "returned" (to hand, deck,
 * or security). If the id is a loose card, that single card. If it is a permanent's
 * TOP card, the whole permanent (top + stack + linked) is taken off the field and its
 * cards are returned (source bounce of a permanent returns the stack with it).
 * Removes the cards from their current location. Returns undefined when not found.
 *
 * A bounce of a permanent is a TRUE leave-the-battle-area: the source `permanentId`
 * ceases to exist (its cards move to hand/deck/security; a re-play makes a NEW id), so
 * its modifier + continuous + subTrigger ledgers must drop — the same WR-02 teardown
 * every other leave seam (delete, DNA-consume, relocate, toBreeding) performs. The
 * teardown is co-located with the removal via `onPermanentRemoved` rather than
 * resolved separately in each caller: hand-rolling the drop per site is exactly how
 * the subTrigger drop drifted out of the relocate/toBreeding seams (see the
 * `dropPermanentLedgers` note above). Loose-card returns leave no battle-area
 * permanent, so the callback is not invoked for them.
 */
export declare function collectForReturn(state: GameState, instanceId: string, onPermanentRemoved?: (permanentId: string) => void): CardInstance[] | undefined;
//# sourceMappingURL=looseInstances.d.ts.map