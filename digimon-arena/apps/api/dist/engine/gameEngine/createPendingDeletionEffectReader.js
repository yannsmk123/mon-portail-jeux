import { canActivate } from "#api/engine/effects/kernel";
import { collectDeletionPending } from "#api/engine/gameEngine/ruleProcess";
export function createPendingDeletionEffectReader({ engine, trigger, transientCandidates, }) {
    const pending = collectDeletionPending(engine, [
        { trigger, transientCandidates: [...transientCandidates], ascensionCandidates: [] },
    ]);
    return () => pending.filter((collected) => {
        const ctx = engine.buildEffectContext(collected.source, collected.triggerInfo ?? trigger);
        ctx.conferredToPermanentId = collected.conferredToPermanentId;
        ctx.conferralGranterInstanceId = collected.conferralGranterInstanceId;
        return canActivate(collected.effect, ctx, engine.tracker);
    });
}
