import type { SecurityDpSnapshot } from "#api/engine/security/SecurityDpSnapshot";
import { EffectDuration, type Seat } from "@aegis/shared";
/** Continuous and turn-scoped DP modifiers applied during a security check battle. */
export declare class SecurityDpLedger {
    private readonly onChange?;
    private readonly continuousBySeat;
    private triggered;
    constructor(onChange?: ((seat: Seat, delta: number) => void) | undefined);
    snapshot(): SecurityDpSnapshot;
    restore(snapshot: SecurityDpSnapshot): void;
    private publish;
    add(seat: Seat, delta: number, opts?: {
        continuous?: boolean;
        duration?: EffectDuration;
    }): void;
    deltaFor(seat: Seat): number;
    deltaForCard(seat: Seat, isDigimon: boolean): number;
    clearContinuous(): void;
    sweepTurnEnd(turnSeat: Seat): void;
}
//# sourceMappingURL=securityDp.d.ts.map