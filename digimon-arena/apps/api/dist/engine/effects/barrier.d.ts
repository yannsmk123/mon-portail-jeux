import { type Permanent, type Seat } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "./subtriggers.js";
export declare const BARRIER_EFFECT_TEXT = "\uFF1CBarrier\uFF1E: you may trash your top security card to prevent this Digimon's deletion.";
export declare function barrierLeaveReplacements(permanentIds: readonly string[], deps: {
    permanentById(id: string): Permanent | undefined;
    hasBarrier(id: string): boolean;
    grantSourceInstanceIds(id: string): readonly string[];
    securityCount(seat: Seat): number;
    decide(seat: Seat, permanentId: string): Promise<boolean>;
    paySecurity(seat: Seat): Promise<void>;
}): ReplacementSubscriptionPrevent[];
//# sourceMappingURL=barrier.d.ts.map