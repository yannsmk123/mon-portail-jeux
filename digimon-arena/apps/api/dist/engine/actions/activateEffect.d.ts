import { EffectTiming, type CardInstance, type GameState, type Permanent, type Seat, type RejectReason } from "@aegis/shared";
import type { CardSource } from "../effects/CardSource.js";
import type { Effect } from "../effects/Effect.js";
import type { EffectContext } from "../effects/EffectContext.js";
import { type CollectedEffect } from "../effects/collect.js";
import { UseTracker } from "../effects/kernel.js";
/**
 * The `activateEffect` player verb (subsystem: intent-protocol-and-room).
 *
 * Activates a card's explicitly-activated `[Main]` ability. Mirrors the source
 * entry where the turn player taps a card to use its main-timing effect
 * (`ActivateMainOptionSecurityEffect` / the `[Main]` activation path), routed in
 * the documented rules through an RPC and resolved by `the engine.ActivateEffectProcess`. All
 * The client has already named the source instance
 * and the effectKey; the server re-validates and resolves.
 *
 * Activated abilities are surfaced by the `activated(...)` builder under the
 * {@link EffectTiming.OnDeclaration} window (the "declarative effect triggered"
 * timing): the verb collects this source's effects for that window, picks the one
 * whose `effectKey` matches the intent, applies the kernel guards
 * (canTrigger/canActivate, including the per-turn `maxPerTurn` limit), and runs its
 * `resolve(ctx)` — which may `await` player decisions via the injected context.
 *
 * Validation order follows the API-CONTRACT "Intent validation contract"
 * (section 4): game/decision gates -> seat/turn/phase -> legality (source in play,
 * controlled by the sender, effect exists and is activatable). On any failure it
 * returns a stable RejectReason and mutates nothing.
 *
 * The verb resolves a SINGLE named effect. Ordering/sequencing multiple
 * simultaneously-triggered effects is the effect-stack-resolution subsystem; this
 * is the direct, player-initiated activation path.
 */
/** The narrowed intent this action handles (mirrors the @aegis/shared Intent variant). */
export interface ActivateEffectIntent {
    sourceInstanceId: string;
    effectKey: string;
}
/**
 * Capabilities the activation needs from the engine, injected so this module does
 * not depend on transport or on the effect-context plumbing's internals.
 */
export interface ActivateEffectDeps {
    /** Locate a card instance anywhere on the board (top card / stack / linked). */
    findInstance(instanceId: string): {
        instance: CardInstance;
        permanent: Permanent | undefined;
    } | undefined;
    /** Build the CardSource for an instance (engine context plumbing). */
    cardSourceOf(instance: CardInstance): CardSource;
    /** Resolve direct and live stack-conferred activation candidates for this card. */
    activationEffectsFor?(instance: CardInstance): readonly CollectedEffect[];
    /** Build the runtime EffectContext for a source + effect (engine context plumbing). */
    makeContext(source: CardSource, effect: Effect, conferredToPermanentId?: string, conferralGranterInstanceId?: string): EffectContext;
    /** Per-turn use ledger (engine-owned; shared with the effect stack). */
    tracker: UseTracker;
    /** Attribute nested effect-driven events to this direct activation while it resolves. */
    enterEffectResolution?(seat: Seat, sourceKinds?: string[], sourcePermanentId?: string): void;
    leaveEffectResolution?(): void;
    /** Begin the public lifecycle only when this activation accepts processing. */
    announceActivation?(source: CardSource, effect: Effect, ctx: EffectContext): () => void;
}
/** The timing window activated `[Main]` abilities are keyed under. */
export declare const ACTIVATE_TIMING = EffectTiming.OnDeclaration;
/** Result of locating + guarding an activation without running it. Pure. */
export type ActivateEffectCheck = {
    ok: false;
    reason: RejectReason;
} | {
    ok: true;
    source: CardSource;
    effect: Effect;
    ctx: EffectContext;
};
/**
 * Validate an activateEffect intent against current state. Pure: mutates nothing
 * (note: building the EffectContext is read-only). Returns the resolved
 * source/effect/context on success so `applyActivateEffect` does not repeat the
 * lookup.
 */
export declare function validateActivateEffect(state: GameState, seat: Seat, intent: ActivateEffectIntent, deps: ActivateEffectDeps): ActivateEffectCheck;
/** What applyActivateEffect produced (for the caller / tests / event log). */
export interface ActivateEffectOutcome {
    sourceCardId: string;
    effectKey: string;
    description: string;
}
/**
 * Validate then run an activated ability. Returns ok synchronously after starting
 * resolution? No — resolution may await player decisions, so callers run this as a
 * continuation (its state mutations sync as Colyseus deltas, any prompt arrives on
 * the decision channel), exactly like the play/digivolve handlers. Registers the
 * use against the per-turn ledger after a successful resolve (source
 * `RegisterUseEffectThisTurn`).
 */
export declare function applyActivateEffect(state: GameState, seat: Seat, intent: ActivateEffectIntent, deps: ActivateEffectDeps): Promise<{
    ok: false;
    reason: RejectReason;
} | {
    ok: true;
    outcome: ActivateEffectOutcome;
}>;
//# sourceMappingURL=activateEffect.d.ts.map