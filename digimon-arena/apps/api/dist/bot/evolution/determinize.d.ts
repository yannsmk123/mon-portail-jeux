import { type Seat } from "@aegis/shared";
import type { GameEngine } from "../../engine/GameEngine.js";
/** Open decklist belief: unknown copies are uniform over unknown hand/deck/security slots.
 * Previously seen copies are NOT pinned to their authoritative hidden location.
 * This approximation discards remembered top-deck/hand information rather than leaking it.
 * Only call at a settled main-phase window or the observer's own block or Counter window,
 * never inside a resolving private selection.
 */
export declare function determinize(engine: GameEngine, observer: Seat, seed: number): Promise<void>;
//# sourceMappingURL=determinize.d.ts.map