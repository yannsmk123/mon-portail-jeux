import type { Seat } from "@aegis/shared/schema/enums";
import type { DecisionApi, EffectContext, SeatScopedDecisionApi } from "../effects/EffectContext.js";
import type { DecisionManager } from "./index.js";
/**
 * Concrete {@link DecisionApi} (`ctx.ask.*`) backed by the {@link DecisionManager}
 * (subsystem: intent-protocol-and-room).
 *
 * The interface (`optional` / `chooseTargets` / `selectCards` / `chooseOption`)
 * lives in the effect-framework contract (EffectContext.ts) because card modules
 * are written against it (card-module contract). This file is the runtime
 * binding that turns each call into a DecisionRequest on the deciding seat and
 * awaits the matching respondDecision — the direct port of the source per-decision
 * coroutine waits (documented behavior `SelectOptional`, documented behavior's
 * select-which-effect prompt), minus all presentation UI.
 *
 * `ctx.ask.*` addresses the effect's controller (`ctx.source.ownerSeat`): the
 * documented rules prompts `cardEffect.EffectSourceCard.Owner` (documented behavior
 * 60), i.e. the source card's owner. `ctx.ask.opponent.*` addresses the other seat
 * (`ctx.game.opponentOf(ctx.source.ownerSeat)`) — for printed text that explicitly
 * assigns the choice to "your opponent" (e.g. "your opponent trashes 1 card in
 * their hand"). Both facades share one implementation (`buildSeatScopedApi`)
 * parameterized only by which seat each call resolves to; there is no flag that
 * defaults to the controller, so a card that needs the opponent's choice cannot
 * accidentally fall back to the controller's.
 *
 * Routing safety: `DecisionManager.request` mirrors the seat into
 * `state.pendingDecision` and the room (`AegisRoom.requestDecision`) unicasts the
 * `DecisionRequest` only to the client mapped to that seat — the other seat's
 * client never receives it. `DecisionManager.respond` re-checks the responding
 * seat against the open decision's seat (not the caller-supplied one) before
 * resolving, so only the addressed seat's `respondDecision` intent can answer —
 * a client cannot answer on the other seat's behalf even by guessing the
 * decisionId. Candidates for an opponent-addressed `selectCards` (e.g. "trash 1
 * card in their hand") are drawn from that seat's OWN hand, so the seat asked to
 * choose already holds the information the choice requires — nothing hidden from
 * seat A is disclosed to seat A, because seat A is never sent the request.
 *
 * Note on scope: the FULL ordered, interruptible resolution loop (collect ->
 * order turn-player-first -> prompt optional -> resolve one-at-a-time -> rescan)
 * is the effect-stack-resolution subsystem (stack.ts). This adapter provides only
 * the decision round-trip those steps (and `activateEffect`) need; it does not
 * order or sequence multiple effects.
 */
export declare function createDecisionApi(manager: DecisionManager, playCostReductionBlocked?: (seat: Seat) => boolean): DecisionApi;
/**
 * `ctx.ask.opponent` is typed optional (see the `DecisionApi.opponent` doc comment)
 * so pre-existing test fixtures do not all need updating. Card code must go through
 * this accessor rather than `ctx.ask.opponent` directly: it throws immediately if
 * the facade is missing, so a fixture that omits it fails loudly the first time an
 * opponent-addressed decision actually runs, instead of resolving `undefined?.foo()`
 * to `undefined` and letting the card silently treat that as an empty selection.
 */
export declare function requireOpponentAsk(ctx: EffectContext): SeatScopedDecisionApi;
//# sourceMappingURL=decisionApi.d.ts.map