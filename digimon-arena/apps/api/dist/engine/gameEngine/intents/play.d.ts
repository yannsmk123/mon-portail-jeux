import { type Intent, type IntentResult, type Seat } from "@aegis/shared";
import { type ActivateEffectIntent } from "../../actions/activateEffect.js";
import { type AssemblyIntent, type DigiXrosIntent, type PlayCardIntent } from "../../actions/index.js";
import type { AppFusionValidation } from "../types.js";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Route the play-card verb (subsystem: play-card). Validates synchronously to
 * produce the immediate IntentResult the room returns to the client; on success,
 * applies the action. Because applyPlayCard can await player decisions while
 * resolving On Play (or the option activation), it runs as a continuation — its
 * state mutations sync to clients as Colyseus deltas and any prompt arrives on the
 * decision channel, matching the API-CONTRACT "Play a card" flow.
 */
export declare function handlePlayCard(engine: GameEngine, seat: Seat, intent: PlayCardIntent): IntentResult;
/**
 * Route the activateEffect verb (subsystem: intent-protocol-and-room). Validates
 * synchronously for the immediate IntentResult; on success runs the named [Main]
 * ability as a continuation (it may await player decisions, whose prompts arrive on
 * the decision channel and whose state mutations sync as Colyseus deltas), then
 * re-checks the turn-end condition. Mirrors the play/digivolve handler shape.
 */
export declare function handleActivateEffect(engine: GameEngine, seat: Seat, intent: ActivateEffectIntent): IntentResult;
/**
 * Route a DigiXros play (subsystem: digiXros). Validates the material/expander declaration
 * synchronously for the immediate IntentResult; on success applies it as a continuation (the
 * placement + On Play can await player decisions), matching the playCard router.
 */
export declare function handleDigiXros(engine: GameEngine, seat: Seat, intent: DigiXrosIntent): IntentResult;
/**
 * Route an Assembly play (subsystem: assembly; §7-3). Validates the trash-material declaration
 * synchronously for the immediate IntentResult; on success applies it as a continuation (the
 * placement + On Play can await player decisions), matching the digiXros/playCard routers.
 */
export declare function handleAssembly(engine: GameEngine, seat: Seat, intent: AssemblyIntent): IntentResult;
/**
 * Route the digivolve verb (subsystem: digivolve). Validates synchronously to
 * produce the immediate IntentResult the room returns to the client; on success,
 * applies the action. Because applyDigivolve can await player decisions while
 * resolving When Digivolving, it runs as a continuation — its state mutations sync
 * to clients as Colyseus deltas and any prompt arrives on the decision channel,
 * matching the API-CONTRACT "Digivolve" flow.
 */
export declare function validateAppFusion(engine: GameEngine, seat: Seat, intent: Extract<Intent, {
    type: "appFusion";
}>): AppFusionValidation;
export declare function handleAppFusion(engine: GameEngine, seat: Seat, intent: Extract<Intent, {
    type: "appFusion";
}>): IntentResult;
//# sourceMappingURL=play.d.ts.map