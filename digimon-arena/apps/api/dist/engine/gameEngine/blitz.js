/**
 * ＜Blitz＞ (CR §16-16): the controller may activate it, then declares the attack like any
 * other attack. The effect that processes it stays paused until that declaration arrives.
 */
export async function awaitBlitzAttackDeclaration(engine, seat, attackerPermanentId, targetIds, provenance) {
    const { sourceCardId, sourceInstanceId, sourcePermanentId, ...effectOptions } = provenance ?? {};
    const response = await engine.decisions.request({
        seat,
        kind: "optional",
        promptText: "Activate Blitz?",
        ...(sourceCardId === undefined ? {} : { sourceCardId }),
        ...(sourceInstanceId === undefined ? {} : { sourceInstanceId }),
        ...(sourcePermanentId === undefined ? {} : { sourcePermanentId }),
        options: { ...effectOptions, promptKey: "activateBlitz" },
    });
    if (engine.state.gameOver || response.kind !== "optional" || !response.accept)
        return undefined;
    const targetId = await new Promise((resolve) => {
        engine.pendingBlitzAttack = {
            seat,
            attackerPermanentId,
            targetIds,
            settle: (chosen) => {
                engine.pendingBlitzAttack = undefined;
                resolve(chosen);
            },
        };
        engine.projection.syncAttackTargets();
    });
    engine.projection.syncAttackTargets();
    return targetId;
}
/** Route the attack intent that declares a pending ＜Blitz＞ attack. */
export function declareBlitzAttack(engine, pending, seat, intent) {
    if (seat !== pending.seat)
        return { ok: false, reason: "not-your-turn" };
    const targetId = attackTargetId(intent.target);
    if (intent.attackerPermanentId !== pending.attackerPermanentId ||
        intent.vortex === true ||
        !pending.targetIds.includes(targetId)) {
        return { ok: false, reason: "illegal-target" };
    }
    pending.settle(targetId);
    return { ok: true };
}
function attackTargetId(target) {
    return target.kind === "player" ? "player" : target.permanentId;
}
