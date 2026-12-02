import { type Intent, type IntentResult, type Seat } from "@aegis/shared";
import type { GameEngine } from "../../GameEngine.js";
/**
 * Validate and apply a single client intent (subsystem: intent-protocol-and-room).
 * Mutates state only on success; every path returns a stable IntentResult the room
 * surfaces (the rejection codes are the API-CONTRACT section 4 vocabulary).
 *
 * Replaces all network transport RPC entry points (RoomManager / TurnStateMachine / OptionalSkill
 * / MultipleSkills RPCs): the only client->server channel is engine dispatch table.
 * Each verb's own action module enforces the validation contract (seat/turn ->
 * open-decision -> legality) and is server-authoritative.
 *
 * The decision gate is enforced per verb (and, for the always-available verbs,
 * deliberately bypassed): while a decision is open only respondDecision and
 * surrender are accepted. Every gated verb keys off the synchronized
 * state.pendingDecision (the contract's source of truth, which the DecisionManager
 * mirrors), so the action modules and the router agree.
 */
export declare function applyIntent(engine: GameEngine, seat: Seat, intent: Intent): IntentResult;
/**
 * Track one accepted async Main verb and make its final turn-end check authoritative.
 *
 * `start` is a THUNK, not a promise: the verb must not begin until every previously
 * accepted verb has fully settled. Intents are gated on an open decision, but nothing
 * gated them on a verb whose triggers were merely still settling, so two resolutions
 * ran concurrently and both could reach a prompt — the second threw out of
 * `DecisionManager.request`, aborting a card's clause halfway (memory never gained, a
 * card never drawn) in whichever card lost the race.
 *
 * Public ordinary verbs are refused while one is in flight (CR 6-5-1). The chain
 * still protects internal continuation ordering. The replies that DRIVE a resolution —
 * respondDecision, respondCounter, and the combat decisions — deliberately bypass engine
 * seam, so serializing here cannot deadlock the chain they are answering.
 *
 * A verb arriving while nothing is in flight still begins SYNCHRONOUSLY, exactly as
 * before: a verb's synchronous prefix (paying cost, moving the card out of hand) has
 * always run by the time `applyIntent` returns, and callers read state expecting that.
 * Only an internally scheduled continuation behind another waits; a client must
 * submit a fresh legal intent after the current action finishes.
 */
export declare function continueMainVerb<T>(engine: GameEngine, start: () => Promise<T>, onResolved: (value: T) => void, onRejected: (error: unknown) => void): void;
//# sourceMappingURL=router.d.ts.map