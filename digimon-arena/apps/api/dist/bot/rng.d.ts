/**
 * A tiny seeded pseudo-random generator (mulberry32).
 *
 * The bot must be reproducible: given the same engine seed and the same bot seed,
 * every decision — including the tie-breaks between equally-scored candidate actions
 * and the length of the think delay — has to come out identical, so a benchmark run
 * or a bug report can be replayed exactly. `Math.random()` cannot offer that.
 */
export interface BotRandom {
    /** Next value in [0, 1). */
    next(): number;
}
export declare function createBotRandom(seed: number): BotRandom;
//# sourceMappingURL=rng.d.ts.map