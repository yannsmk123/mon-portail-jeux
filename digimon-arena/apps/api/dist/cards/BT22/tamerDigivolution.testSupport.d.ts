import { type EngineSetup, type SeatSpec } from "../../engine/testkit/harness.js";
/** A Digimon card whose printed digivolution requirement names a Tamer. */
export interface TamerDigivolution {
    digimon: string;
    tamer: string;
    /** A Tamer card with a [Security] effect, placed under the Digimon for the security-effect ruling. */
    securityTamer: string;
}
/** Ruling ids, one per KB Q&A the shared Tamer-digivolution rulings answer. */
export interface TamerDigivolutionRulings {
    noAttackTheTurnTheTamerEntered: string;
    digivolvesAsTamer: string;
    bonusDraw: string;
    tamerIsDigivolutionCard: string;
    noSecurityEffect: string;
}
export declare function digivolveFromTamer(s: EngineSetup, tamerAlias?: string, digimonAlias?: string): import("@aegis/shared").IntentResult;
/** Seat 0 with the Tamer on the field and the Digimon card in hand, ready to digivolve. */
export declare function tamerReadyToDigivolve(card: TamerDigivolution, extra?: {
    seat0?: SeatSpec;
    seat1?: SeatSpec;
    enteredThisTurn?: boolean;
    acceptOptional?: boolean;
}): Promise<EngineSetup>;
export declare function digivolveTamer(s: EngineSetup, card: TamerDigivolution): Promise<void>;
/** The KB Q&A rulings every Digimon that digivolves from a Tamer shares. */
export declare function itFollowsTamerDigivolutionRulings(card: TamerDigivolution, q: TamerDigivolutionRulings): void;
//# sourceMappingURL=tamerDigivolution.testSupport.d.ts.map