import type { ManualIntent } from "#shared/manual/ManualCommand";
/**
 * Client -> server intents: a single discriminated union. The client sends
 * `room.send(intent.type, payloadWithoutType)`; the room reassembles
 * `{ type, ...payload }`. Every intent is validated server-side; illegal ones
 * produce an `actionRejected` event and no state change (API-CONTRACT section 4).
 */
export type Intent = ManualIntent | {
    type: "ready";
} | {
    type: "mulligan";
    keep: boolean;
} | {
    type: "playCard";
    instanceId: string;
    /** Choose the Digimon or Option side of a DUAL card. */
    useAs?: "digimon" | "option";
    targetSlot?: number;
    digiXros?: DigiXrosPlan;
    assembly?: AssemblyPlan;
} | {
    type: "appFusion";
    permanentId: string;
    instanceId: string;
    linkedInstanceId: string;
} | {
    type: "digivolve";
    permanentId: string;
    instanceId: string;
    useAlternateCost?: boolean;
    /** Declare App Fusion using this linked partner instead of a normal evolution requirement. */
    appFusionLinkedInstanceId?: string;
    /** Explicit index in digivolutionRequirementsFor(cardId); server revalidates every gate. */
    alternateRequirementIndex?: number;
    /** Explicitly use the card's Blast Digivolve waiver; omitted for a normal evolution. */
    useBlastDigivolve?: boolean;
    /** Declare App Fusion using this linked card on the chosen battle-area Digimon. */
    appFusionLinkInstanceId?: string;
} | {
    type: "hatchEgg";
} | {
    type: "moveFromBreeding";
    permanentId: string;
} | {
    type: "activateEffect";
    sourceInstanceId: string;
    effectKey: string;
} | {
    type: "linkCard";
    instanceId: string;
    targetPermanentId: string;
} | {
    type: "dnaDigivolve";
    materialPermanentIds: string[];
    instanceId: string;
    /** Explicitly use the card's Blast DNA Digivolve waiver; omitted for normal DNA. */
    useBlastDigivolve?: boolean;
} | {
    type: "endPhase";
} | {
    type: "attack";
    attackerPermanentId: string;
    target: AttackTarget;
    vortex?: boolean;
} | {
    type: "declareBlock";
    blockerPermanentId: string;
} | {
    type: "declineBlock";
} | {
    type: "respondCounter";
    sourceInstanceId?: string;
    effectKey?: string;
} | {
    type: "respondAlliance";
    allyPermanentId?: string;
} | {
    type: "respondEvade";
    permanentId: string;
    accept: boolean;
} | {
    type: "respondBarrier";
    permanentId: string;
    accept: boolean;
} | {
    type: "respondDecision";
    decisionId: string;
    response: DecisionResponse;
} | {
    type: "surrender";
};
export type IntentType = Intent["type"];
/**
 * card that has a `digiXrosRequirement`, the player MAY place specified named material cards under
 * it; each placed card reduces the play cost by the requirement's per-card value. Materials come
 * from the player's hand and battle area by default; the trash and cards under the player's Tamers
 * become legal source zones only while an expander effect (BT19-079 / BT19-087 / EX4-062) is active
 * — the player suspends those Tamers (`expanderPermanentIds`) as the activation cost. The server
 * validates the whole declaration atomically and is the sole authority on legality.
 */
export interface DigiXrosPlan {
    /** Instance ids of the material cards to place under the played card (hand / battle-area top / trash / under-Tamer). */
    materialInstanceIds: string[];
    /** Permanent ids of the player's expander Tamers to suspend to unlock the trash / under-Tamer source zones. */
    expanderPermanentIds?: string[];
    /** Selected host when an expander restricts under-Tamer materials to one Tamer. */
    underTamerHostPermanentId?: string;
}
/**
 * card that has an `assemblyRequirement` (§7-3), the player MAY place the EXACT named/traited
 * card count from their TRASH under it, reducing the play cost by the requirement's fixed amount.
 * Unlike DigiXros, materials come from the trash only — never hand/battle-area/under-Tamer — and
 * the reduction is a flat amount, not per-material scaling. The server validates the whole
 * declaration atomically and is the sole authority on legality.
 */
export interface AssemblyPlan {
    /** Trash instance ids to place under the played card, in stacking-declaration order (§7-3-2-6:
     *  the requirement's left-to-right slot order for distinct slots, or the player's own choice
     *  for a single repeated slot). */
    materialInstanceIds: string[];
}
export type AttackTarget = {
    kind: "player";
} | {
    kind: "permanent";
    permanentId: string;
};
/**
 * Answer to an `orderTriggers` decision. `order[0]` resolves next. When the request sets
 * `acceptsResolutionPlan`, the rest of `order` is the controller's planned order for the
 * other offered entries, and `optionalAnswers` presets the yes/no questions each entry's
 * effect asks (true = use, false = skip); entries without a preset are still asked.
 */
export interface OrderTriggersResponse {
    kind: "orderTriggers";
    order: string[];
    optionalAnswers?: Record<string, boolean>;
    orderIndexes?: number[];
    optionalAnswersByIndex?: (boolean | null)[];
}
export type DecisionResponse = {
    kind: "optional";
    accept: boolean;
} | {
    kind: "chooseTargets";
    instanceIds: string[];
} | {
    kind: "selectCards";
    instanceIds: string[];
} | {
    kind: "orderCards";
    order: string[];
} | OrderTriggersResponse | {
    kind: "chooseOption";
    optionIndex: number;
};
/**
 * Result of validating + applying an intent. Mutation happens only when `ok` is
 * true; otherwise `reason` is a stable, client-surfaceable code.
 */
export type IntentResult = {
    ok: true;
} | {
    ok: false;
    reason: RejectReason;
};
/**
 * Stable rejection codes sent in `actionRejected` events
 * (API-CONTRACT "Intent validation contract").
 *
 * Generic / shared
 */
export type RejectReason = "not-your-turn" | "wrong-phase" | "decision-pending" | "illegal-target" | "insufficient-memory" | "card-not-in-zone" | "no-such-card" | "not-implemented" | "unknown-intent" | "not-playable-kind" | "no-empty-slot" | "play-prohibited" | "color-requirement-unmet" | "not-digixros" | "no-materials" | "invalid-material" | "invalid-expander" | "not-assembly" | "invalid-evolution" | "no-such-permanent" | "not-controller" | "not-a-digimon" | "breeding-occupied" | "egg-deck-empty" | "breeding-empty" | "not-movable" | "move-prohibited" | "not-linkable" | "link-requirement-unmet";
/** Narrowing helper used by intent handlers. */
export declare function isIntentOfType<T extends IntentType>(intent: Intent, type: T): intent is Extract<Intent, {
    type: T;
}>;
//# sourceMappingURL=intents.d.ts.map