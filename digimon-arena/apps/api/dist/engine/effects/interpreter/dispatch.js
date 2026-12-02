// The one cycle the interpreter cannot design away: `runAction` dispatches to the per-kind
// handlers, and several handlers run nested actions or whole effects of their own.
//
// Rather than let those modules import each other in a circle, handlers call the runners
// through this seam and the two owning modules install themselves at load time. That keeps the
// module graph acyclic, so the layering is a property a linter can check rather than a
// convention, and a missing install fails loudly instead of as `undefined is not a function`.
let actionRunner;
let effectRunner;
/** Called by `runAction.ts` at load time. */
export function installActionRunner(runner) {
    actionRunner = runner;
}
/** Called by `effect.ts` at load time. */
export function installEffectRunner(runner) {
    effectRunner = runner;
}
export const runAction = (ctx, action) => {
    if (actionRunner === undefined) {
        throw new Error("interpreter dispatch: runAction was called before runAction.ts installed it. Import the " +
            "interpreter through ./interpreter.js so every layer is loaded.");
    }
    return actionRunner(ctx, action);
};
export const runEffect = (ctx, effect) => {
    if (effectRunner === undefined) {
        throw new Error("interpreter dispatch: runEffect was called before effect.ts installed it. Import the " +
            "interpreter through ./interpreter.js so every layer is loaded.");
    }
    return effectRunner(ctx, effect);
};
