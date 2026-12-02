import { buildSubTriggerSourceContext } from "#api/engine/gameEngine/subTriggers";
export function getAttackRedirection({ engine, attacker, targetPermanentId }) {
    const targets = new Set();
    const budgets = new Set();
    let repeatable = false;
    for (const sub of engine.subTriggers.subscriptionsFor("whenOpponentAttacks")) {
        if (sub.attackRedirectTargetIds === undefined) {
            continue;
        }
        if (sub.oncePerTurnKey !== undefined && engine.tracker.count(sub.oncePerTurnKey, "subtrigger") > 0) {
            continue;
        }
        const ctx = buildSubTriggerSourceContext(engine, sub, {
            attackerPermanentId: attacker.permanentId,
            targetPermanentId,
            defenderPermanentId: targetPermanentId,
            subjectPermanentId: attacker.permanentId,
            attackerDPAtDeclaration: attacker.currentDP,
            turnSeat: engine.state.turnSeat,
        });
        if (ctx === undefined ||
            ctx.source.ownerSeat === attacker.controllerSeat ||
            sub.matches?.(ctx) === false ||
            sub.canFire?.(ctx) === false ||
            sub.hasLegalOutcome?.(ctx) === false) {
            continue;
        }
        const ids = sub.attackRedirectTargetIds(ctx).filter((id) => id !== targetPermanentId);
        if (ids.length === 0) {
            continue;
        }
        if (sub.attackRedirectRequiresSelfSuspend) {
            budgets.add(`suspend/${ctx.source.permanent()?.permanentId}`);
        }
        else if (sub.oncePerTurnKey !== undefined || sub.once) {
            budgets.add(sub.oncePerTurnKey ?? sub.id);
        }
        else {
            repeatable = true;
        }
        for (const id of ids) {
            targets.add(id);
        }
    }
    return { targetIds: [...targets], capacity: repeatable ? Number.POSITIVE_INFINITY : budgets.size };
}
