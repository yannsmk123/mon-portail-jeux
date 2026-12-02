import { canActivate, canTrigger } from "#api/engine/effects/kernel";
export function buildResidentCostSourceActive({ engine, payload: { effect, ctx } }) {
    return () => canTrigger(effect, ctx, engine.tracker) && canActivate(effect, ctx, engine.tracker);
}
