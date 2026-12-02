import { observeEffectActivation } from "../effects/activationPresentation.js";
import { EffectTiming, Phase, } from "@aegis/shared";
import { effectProvenanceKinds } from "../effects/effectProvenance.js";
import { effectsOf } from "../effects/collect.js";
import { canTrigger, canActivate } from "../effects/kernel.js";
/** The timing window activated `[Main]` abilities are keyed under. */
export const ACTIVATE_TIMING = EffectTiming.OnDeclaration;
/**
 * Validate an activateEffect intent against current state. Pure: mutates nothing
 * (note: building the EffectContext is read-only). Returns the resolved
 * source/effect/context on success so `applyActivateEffect` does not repeat the
 * lookup.
 */
export function validateActivateEffect(state, seat, intent, deps) {
    // 1. Game / decision gates, then seat / turn / phase. Activated abilities are a
    //    Main-phase verb of the turn player.
    if (state.gameOver)
        return { ok: false, reason: "illegal-target" };
    if (state.pendingDecision !== undefined)
        return { ok: false, reason: "decision-pending" };
    if (state.turnSeat !== seat)
        return { ok: false, reason: "not-your-turn" };
    if (state.phase !== Phase.Main)
        return { ok: false, reason: "wrong-phase" };
    // 2. The source card must exist on the board.
    const found = deps.findInstance(intent.sourceInstanceId);
    if (found === undefined)
        return { ok: false, reason: "card-not-in-zone" };
    // 3. The sender must control the source (a permanent it controls, or — for a
    //    loose card — own it).
    const controller = found.permanent !== undefined ? found.permanent.controllerSeat : found.instance.ownerSeat;
    if (controller !== seat)
        return { ok: false, reason: "illegal-target" };
    // 4. The named effect must be one this card contributes at the activation window,
    // either directly or through a live stack-effect conferral onto its host.
    const directSource = deps.cardSourceOf(found.instance);
    const candidate = deps.activationEffectsFor?.(found.instance).find((entry) => entry.effect.effectKey === intent.effectKey) ??
        (deps.activationEffectsFor === undefined
            ? effectsOf(ACTIVATE_TIMING, directSource)
                .filter((effect) => effect.effectKey === intent.effectKey)
                .map((effect) => ({ source: directSource, effect }))[0]
            : undefined);
    if (candidate === undefined)
        return { ok: false, reason: "illegal-target" };
    // 5. The kernel guards must pass (trigger predicate + per-turn limit, then the
    //    activation predicate + inherited/linked placement guard).
    const { source, effect, conferredToPermanentId, conferralGranterInstanceId } = candidate;
    const ctx = deps.makeContext(source, effect, conferredToPermanentId, conferralGranterInstanceId);
    if (!canTrigger(effect, ctx, deps.tracker))
        return { ok: false, reason: "illegal-target" };
    if (!canActivate(effect, ctx, deps.tracker))
        return { ok: false, reason: "illegal-target" };
    return { ok: true, source, effect, ctx };
}
/**
 * Validate then run an activated ability. Returns ok synchronously after starting
 * resolution? No — resolution may await player decisions, so callers run this as a
 * continuation (its state mutations sync as Colyseus deltas, any prompt arrives on
 * the decision channel), exactly like the play/digivolve handlers. Registers the
 * use against the per-turn ledger after a successful resolve (source
 * `RegisterUseEffectThisTurn`).
 */
export async function applyActivateEffect(state, seat, intent, deps) {
    const check = validateActivateEffect(state, seat, intent, deps);
    if (!check.ok)
        return check;
    const { source, effect, ctx } = check;
    ctx.declaredProcessingCondition = true;
    const sourceKinds = effectProvenanceKinds(ctx, { isLinked: effect.isLinked });
    ctx.effectSourceKinds = sourceKinds;
    let finishPresentation;
    const presentation = observeEffectActivation(ctx, effect.activationDeferred === true, () => {
        finishPresentation = deps.announceActivation?.(source, effect, ctx);
    });
    deps.enterEffectResolution?.(source.ownerSeat, sourceKinds, source.permanent()?.permanentId);
    try {
        await effect.resolve(ctx);
    }
    finally {
        deps.leaveEffectResolution?.();
        presentation.restore();
        finishPresentation?.();
    }
    if (ctx.oncePerTurnActivationDeclined !== true) {
        deps.tracker.register(source.instanceId, effect.effectKey);
    }
    return {
        ok: true,
        outcome: {
            sourceCardId: source.cardId,
            effectKey: effect.effectKey,
            description: effect.description,
        },
    };
}
