import type { CardDefinition } from "../cards/types.js";
import type { CardEffect } from "./ir/card.js";
import type { SubTriggerEvent } from "./ir/actions/subTrigger.js";
import type { EffectTrigger } from "./ir/triggers.js";
/**
 * Match compiled IR back to the printed clause it came from, so a decision or a log can
 * show the player the words on the card instead of an engine summary. A card can print
 * several clauses under one timing bracket (EX13-023 prints two [When Digivolving]
 * lines), so the trigger alone is not enough: the `raw` fragments the IR keeps are used
 * to tell those clauses apart, and a watcher's event phrase is the last resort.
 */
/** The printed bracket for each trigger that is spelled as a bracket on the card. */
export declare const PRINTED_TIMING_LABELS: Readonly<Partial<Record<EffectTrigger, string>>>;
/** Triggers whose clauses hold watchers ("When one of your Digimon becomes suspended, ..."). */
export declare const CONTINUOUS_TRIGGERS: ReadonlySet<EffectTrigger>;
export interface PrintedClause {
    labels: ReadonlySet<string>;
    text: string;
}
/**
 * A regex source matching a timing label as printed. Some texts use a typographic apostrophe
 * ("[End of Opponent’s Turn]", BT13-103), so either apostrophe matches.
 */
export declare const printedTimingLabelPattern: (label: string) => string;
/** The canonical spelling of a label matched by {@link printedTimingLabelPattern}. */
export declare const canonicalTimingLabel: (printed: string) => string;
/** A granted effect's quoted timing belongs to the enclosing clause, not a new one. */
export declare function isInsidePrintedQuote(text: string, index: number): boolean;
/** A timing followed by "effect(s)", including "[On Play] or [When Digivolving] effect", is a reference. */
export declare function isPrintedTimingReference(text: string, bracketEnd: number): boolean;
/**
 * Split a printed text box into its clauses: each starts at a run of timing brackets
 * separated only by whitespace ("[On Play] [When Digivolving] ...") and runs to the next
 * such run. Text before the first bracket (keywords, digivolve costs) is not a clause.
 */
export declare function splitPrintedClauses(text: string | undefined): PrintedClause[];
/**
 * The bullets ("・...") a printed clause lists, in printed order: the options of an "activate
 * 1 of the effects below" choice. A bullet ends at the next bullet or line break.
 */
export declare function printedModalBullets(clauseText: string): string[];
/** The text a printed clause prints before its first bullet ("[When Digivolving] Activate 1 of the effects below:"). */
export declare function printedModalPreamble(clauseText: string): string;
/** Every `raw` fragment the IR kept for this node, at any depth. */
export declare function rawHints(node: unknown, out?: string[]): string[];
/** Every printed clause opened by the trigger's bracket, in printed order. */
export declare function printedClausesForTrigger({ definition, trigger, inherited, linked, }: {
    definition: CardDefinition;
    trigger: EffectTrigger;
    inherited: boolean;
    linked?: boolean;
}): string[];
/**
 * The printed clause a compiled effect came from, when the card text makes that unambiguous.
 * `requireHints` is for an effect that shares its trigger with another compiled effect of the
 * same card: one of them may be synthesized (a ＜Delay＞ body registered as a second [Main]),
 * so a lone printed clause is claimed only by the effect whose raw fragments it contains.
 */
export declare function printedClauseForEffect({ definition, effect, requireHints, }: {
    definition: CardDefinition;
    effect: CardEffect;
    requireHints?: boolean;
}): string | undefined;
/**
 * The printed continuous clause ("[All Turns] When ..., ...") a watcher implements. The
 * enclosing effect's bracket narrows the candidates; a synthetic Static effect may stand
 * for any of the three continuous brackets.
 */
export declare function printedClauseForWatcher({ definition, effect, event, action, }: {
    definition: CardDefinition;
    effect: CardEffect;
    event: SubTriggerEvent;
    action: unknown;
}): string | undefined;
//# sourceMappingURL=printedClauses.d.ts.map