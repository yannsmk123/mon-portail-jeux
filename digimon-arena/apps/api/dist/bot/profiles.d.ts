import { BotStyle } from "@aegis/shared/bot/BotStyle";
/**
 * Bot personalities, expressed purely as data.
 *
 * Every profile drives the SAME evaluation function (`evaluate.ts`); a personality is
 * a set of weights and thresholds, never a code branch. Adding a personality therefore
 * means adding an entry here, and a behavior difference between two personalities is
 * always explainable as a weight difference.
 *
 * Units: one point is roughly "one memory". A weight multiplies a quantity already
 * normalised into those points (see `bodyValue` in `evaluate.ts`).
 */
export interface BotWeights {
    /** Value of stripping one card off the opponent's security stack. */
    securityAttack: number;
    /** Score awarded to an attack that wins the game outright. Dominates everything. */
    lethal: number;
    /** How much the chance of the checked security card killing the attacker matters. */
    securityRisk: number;
    /** Assumed probability [0,1] that a ＜Blocker＞ big enough to win actually blocks. */
    blockerRisk: number;
    /** How much being left suspended in front of bigger Digimon deters the attack. */
    retaliation: number;
    /** Value of deleting an opposing Digimon. */
    removal: number;
    /** Cost of losing one of our own Digimon. */
    loss: number;
    /** Per 1000 DP gained by a digivolution. */
    dpGain: number;
    /** Per level gained by a digivolution. */
    levelGain: number;
    /** Value of the card a digivolution draws. */
    digivolveDraw: number;
    /** Extra value for growing the Digimon that is safe in the breeding area. */
    breedingGrowth: number;
    /** Penalty for a digivolution that gains neither DP nor level. */
    downgrade: number;
    /** Multiplier on a freshly played Digimon's body value. */
    playBody: number;
    /** Flat value of resolving a Tamer. */
    tamer: number;
    /** Flat value of resolving an Option. */
    option: number;
    /** Discount applied to an Option while the opponent has no board to answer. */
    optionIdleDiscount: number;
    /** Flat value of firing an available [Main] activated ability. */
    activate: number;
    /** Per point of memory spent that we already had. */
    memorySpend: number;
    /** Per point of memory handed to the opponent by overspending. */
    memoryHandover: number;
    /** Flat cost of crossing zero at all — it ends our turn. */
    crossZero: number;
    /** Extra cost of crossing zero per still-unspent attacker (min 3 counted). */
    crossZeroPerReadyAttacker: number;
    /** Value of preventing one security check by blocking. */
    securityDefend: number;
    /** Multiplier on `securityDefend` while our security is nearly gone. */
    criticalSecurityMultiplier: number;
    /** A block is declared only when its score clears this bar. */
    blockThreshold: number;
    /** ＜Barrier＞ trashes a security card; the saved Digimon must be worth this much. */
    barrierThreshold: number;
    /** Lowest level the bot is willing to move out of the raising area. */
    deployLevel: number;
    /** An action is only taken when it beats passing by this margin. */
    actionThreshold: number;
}
export interface BotProfile {
    readonly name: BotProfileName;
    readonly weights: BotWeights;
}
export type BotProfileName = BotStyle;
export declare const BOT_PROFILES: Readonly<Record<BotProfileName, BotProfile>>;
export declare const DEFAULT_BOT_PROFILE: BotProfile;
export declare const BOT_PROFILE_NAMES: readonly BotProfileName[];
/** Resolve a profile by name, or hand back an explicit profile unchanged. */
export declare function resolveBotProfile(profile: BotProfileName | BotProfile | undefined): BotProfile;
export declare function isBotProfileName(value: string): value is BotProfileName;
//# sourceMappingURL=profiles.d.ts.map