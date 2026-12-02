import { type Seat } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Re-evaluate the turn-end condition after a turn-player verb has resolved: end the
 * Main phase if the gauge has crossed to the opponent, then auto-end it if the turn
 * player has no remaining legal action. Must run AFTER a continuation-based verb's
 * awaited effect resolves — running it synchronously after dispatch would end the
 * turn on the play cost's cross before the On Play effect ever ran.
 */
export declare function checkTurnEndAfterVerb(engine: GameEngine): void;
export declare function isNewlyPlayedRushAttacker(engine: GameEngine, permanentId: string): boolean;
/**
 * Whether `seat` has at least one legal Main-phase action right now: a playable
 * card, a digivolve option, a DNA digivolution, a link declaration, an available
 * attack, or an activatable [Main] effect. Returns as soon as any action is found
 * possible (short-circuit). Used to auto-end the turn when the player has nothing
 * left to do.
 *
 * Effect and link availability is read from the projections `syncActivatableEffects`
 * and `syncLinkTargets` publish for the client, recomputed here so the gate and the
 * affordances the player sees can never disagree about what is legal.
 */
export declare function hasAnyMainPhaseAction(engine: GameEngine, seat: Seat): boolean;
//# sourceMappingURL=turnEnd.d.ts.map