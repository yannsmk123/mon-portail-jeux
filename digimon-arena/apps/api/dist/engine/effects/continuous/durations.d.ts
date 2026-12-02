import { EffectDuration, type Seat } from "@aegis/shared";
import type { DurationBoundary } from "../modifiers.js";
/**
 * Which boundary sweep clears which duration.
 */
/** Which boundary clears a continuous duration (mirrors modifiers.clearsAt). */
export declare function clearsAt(duration: EffectDuration, boundary: DurationBoundary, ownerSeat: Seat, sweepSeat: Seat): boolean;
//# sourceMappingURL=durations.d.ts.map