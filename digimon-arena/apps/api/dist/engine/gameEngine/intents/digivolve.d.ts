import { type IntentResult, type Seat } from "@aegis/shared";
import { type DigivolveIntent, type DnaDigivolveIntent, type LinkCardIntent } from "../../actions/index.js";
import type { GameEngine } from "../../GameEngine.js";
export declare function handleDigivolve(engine: GameEngine, seat: Seat, intent: DigivolveIntent): IntentResult;
/**
 * Route the linkCard verb (subsystem: link; §6-5-1-4/§10-1 — the hand half only,
 * see actions/link.ts). Validates synchronously to produce the immediate
 * IntentResult the room returns to the client; on success, applies the action as a
 * continuation (the Link primitive can await the `whenLinked` SubTrigger bus),
 * matching the pattern of the other Main-phase verbs above.
 */
export declare function handleLinkCard(engine: GameEngine, seat: Seat, intent: LinkCardIntent): IntentResult;
/**
 * Route the dnaDigivolve verb (subsystem: dna-digivolve; §8-2 DNA digivolution as a
 * player-declared action — see actions/dnaDigivolve.ts). Validates synchronously to
 * produce the immediate IntentResult the room returns to the client; on success, applies
 * the action as a continuation (the merge primitive draws and fires WhenDigivolving),
 * matching the pattern of the other Main-phase verbs above.
 */
export declare function handleDnaDigivolve(engine: GameEngine, seat: Seat, intent: DnaDigivolveIntent): IntentResult;
//# sourceMappingURL=digivolve.d.ts.map