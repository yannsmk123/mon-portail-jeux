import { EffectTiming } from "@aegis/shared";
import { effectsOf } from "../effects/collect.js";
import { canTrigger, canActivate } from "../effects/kernel.js";
import { effectProvenanceKinds } from "../effects/effectProvenance.js";
/** The timing window [Counter] effects are keyed under (§11-3 Counter Timing). */
export const COUNTER_TIMING = EffectTiming.OnCounterTiming;
/**
 * Validate a respondCounter intent against current state. Pure: mutates nothing
 * (building the EffectContext is read-only).
 */
export function validateRespondCounter(seat, intent, deps) {
    // 1. A counter window must be open, and it must be this seat's to answer.
    if (!deps.combat.hasOpenCounterWindow)
        return { ok: false, reason: "wrong-phase" };
    if (deps.combat.counterWindowSeat !== seat)
        return { ok: false, reason: "not-your-turn" };
    // Passing is always legal while the window is open.
    if (intent.sourceInstanceId === undefined)
        return { ok: true, pass: true };
    if (intent.effectKey === undefined)
        return { ok: false, reason: "illegal-target" };
    // 2. §11-3-2: at most 1 [Counter] effect activated per attack.
    if (deps.combat.counterActivationsRemaining <= 0)
        return { ok: false, reason: "illegal-target" };
    // 3. The source card must exist on the board and be controlled by this seat.
    const found = deps.findInstance(intent.sourceInstanceId);
    if (found === undefined)
        return { ok: false, reason: "card-not-in-zone" };
    const controller = found.permanent !== undefined ? found.permanent.controllerSeat : found.instance.ownerSeat;
    if (controller !== seat)
        return { ok: false, reason: "illegal-target" };
    // 4. The named effect must be one this card contributes at the Counter Timing window.
    const source = deps.cardSourceOf(found.instance);
    const effect = effectsOf(COUNTER_TIMING, source).find((e) => e.effectKey === intent.effectKey);
    if (effect === undefined)
        return { ok: false, reason: "illegal-target" };
    // 5. The kernel guards must pass (trigger predicate + per-turn limit, then the
    //    activation predicate + inherited/linked placement guard).
    const ctx = deps.makeContext(source, effect);
    if (!canTrigger(effect, ctx, deps.tracker))
        return { ok: false, reason: "illegal-target" };
    if (!canActivate(effect, ctx, deps.tracker))
        return { ok: false, reason: "illegal-target" };
    return { ok: true, pass: false, source, effect, ctx };
}
/**
 * Validate then run a respondCounter verb. A pass closes the window immediately;
 * an activation resolves the chosen [Counter] effect and THEN closes the window
 * (registering the §11-3-2 per-attack cap) — mirroring `applyActivateEffect`'s
 * resolve-then-register order.
 */
export async function applyRespondCounter(seat, intent, deps) {
    const check = validateRespondCounter(seat, intent, deps);
    if (!check.ok)
        return check;
    if (check.pass) {
        deps.combat.resolveCounterPass(seat);
        return { ok: true, outcome: { pass: true } };
    }
    const { source, effect, ctx } = check;
    // Counter is a defending-player effect, even while the attacker owns the turn.
    // Carry the same provenance as triggered effects so opponent-only immunity and
    // source-kind restrictions see the actual card that is resolving (GitHub #5050).
    const sourceKinds = effectProvenanceKinds(ctx, { isLinked: effect.isLinked });
    ctx.effectSourceKinds = sourceKinds;
    const resolveBody = async () => {
        ctx.fx.enterEffectResolution?.(source.ownerSeat, sourceKinds, source.permanent()?.permanentId);
        try {
            await effect.resolve(ctx);
        }
        finally {
            ctx.fx.leaveEffectResolution?.();
        }
        deps.tracker.register(source.instanceId, effect.effectKey);
    };
    if (deps.resolveInWindow)
        await deps.resolveInWindow(resolveBody);
    else
        await resolveBody();
    deps.combat.resolveCounterActivated(seat);
    return {
        ok: true,
        outcome: { pass: false, sourceCardId: source.cardId, effectKey: effect.effectKey, description: effect.description },
    };
}
