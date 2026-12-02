import { type Action, type CardDefinition, type CardEffect, type Cost } from "@aegis/shared";
/**
 * Turn an IR identifier into a readable phrase ("payMemory" -> "Pay memory").
 * Last resort for {@link describeCost} only. {@link describeAction} deliberately does
 * not use it: the client drops a bare identifier prompt and shows the printed clause
 * instead, while a spaced-out identifier ("Cost gated block") reads as card text and
 * reaches the player.
 */
export declare function humanizeIdentifier(identifier: string): string;
/**
 * The IR's `raw` fields normally carry the card's printed clause, but some compiled
 * cards store an internal identifier there instead (a Replacement whose `raw` is its
 * event name, "wouldBeDeleted"). Prompts must never show one, so this returns the text
 * only when it reads as printed card text, and `undefined` when it is an identifier.
 */
export declare function printedClause(raw: string | undefined): string | undefined;
/**
 * Whether a description is engine bookkeeping rather than card text: a bare event or IR name
 * ("whenPlayed"), an IR call ("GainTriggeredEffect(whenSuspended)"), a runtime id ("perm-4"),
 * or one of the engine's own watcher labels. Players must never read one.
 */
export declare function isInternalDescription(text: string): boolean;
/** A trigger or watcher event as players read it: "On Deletion", "When suspended". */
export declare function triggerLabel(trigger: string): string;
/**
 * What players read for a watcher that carries a grant on to permanents entering later: the
 * granting clause as printed, else a sentence naming the card.
 */
export declare function laterEntrantGrantClause(activeEffectText: string | undefined, definition: CardDefinition): string;
/** The clause a granting text quotes ("gain “[On Deletion] ...”"), when it quotes exactly one. */
export declare function quotedGrantedClause(text: string | undefined): string | undefined;
type PrintedBoxes = Pick<CardDefinition, "effectText" | "inheritedEffectText" | "securityEffectText">;
/** `text` when it is a verbatim part of the card's printed boxes, not an engine summary of it. */
export declare function printedOnCard(text: string | undefined, definition: PrintedBoxes): string | undefined;
/**
 * The one printed line of a box that reads as a watcher ("When this card is trashed from the
 * hand, ..."), possibly behind timing brackets. Undefined when the box has none or several.
 */
export declare function soleWatcherLine(box: string | undefined): string | undefined;
/** The unambiguous activation clause printed in a linked card's own box. */
export declare function soleLinkingClause(box: string | undefined): string | undefined;
/** Short human description of an activation cost for an optional prompt / log. */
export declare function describeCost(cost: Cost): string;
export declare function describeAction(action: Action): string;
export declare function describeEffect(effect: CardEffect): string;
export {};
//# sourceMappingURL=describe.d.ts.map