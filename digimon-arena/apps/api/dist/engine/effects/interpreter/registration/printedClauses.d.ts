import { type CompiledCard } from "@aegis/shared";
/**
 * Fill in the printed clause each compiled effect and watcher came from, wherever the card
 * text makes that unambiguous. Decisions, the trigger chooser, and the feed all show
 * `description` (or a watcher's `printedClause`) to the player; an authored one is never replaced.
 */
export declare function withPrintedClauses(cardId: string, compiled: CompiledCard): CompiledCard;
//# sourceMappingURL=printedClauses.d.ts.map