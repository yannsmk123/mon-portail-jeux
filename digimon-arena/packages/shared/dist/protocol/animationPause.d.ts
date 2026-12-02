import type { ServerEvent } from "./events.js";
import type { Seat } from "../schema/enums.js";
export type EffectSpeed = "reading" | "verySlow" | "slow" | "normal" | "fast";
export declare const EFFECT_SPEEDS: readonly EffectSpeed[];
export declare const DEFAULT_EFFECT_SPEED: EffectSpeed;
/** What each Effect speed multiplies the client's effect beats by. */
export declare const EFFECT_SPEED_SCALE: Record<EffectSpeed, number>;
/**
 * Extra time the opponent's played or digivolved card stays centre-screen. The showcase
 * itself keeps the reference client's 560 ms beat, which players who read the board
 * fast prefer; Slow is for the ones who could not tell what the opponent just did.
 */
export declare const OPPONENT_SHOWCASE_EXTRA_HOLD_MS: Record<EffectSpeed, number>;
/**
 * How much each effect still to play stretches the client's board, prompt and stall budgets,
 * at Normal speed: one effect's source glow, clause and results.
 */
export declare const EFFECT_UNIT_MS = 2500;
export declare function isEffectSpeed(value: unknown): value is EffectSpeed;
/** Client -> server: the seat's Effect speed. Sent on join and whenever the player changes it. */
export declare const ANIMATION_SPEED_CHANNEL: "animationSpeed";
export interface AnimationSpeedReport {
    speed: EffectSpeed;
}
/** Normal-speed length of what the client draws for each event. */
export declare const EVENT_ANIMATION_MS: Partial<Record<ServerEvent["kind"], number>>;
/** How long `viewer`'s screen spends on `event` at `speed`. */
export declare function eventAnimationMs(event: Pick<ServerEvent, "kind"> & {
    seat?: Seat;
}, viewer: Seat, speed: EffectSpeed): number;
//# sourceMappingURL=animationPause.d.ts.map