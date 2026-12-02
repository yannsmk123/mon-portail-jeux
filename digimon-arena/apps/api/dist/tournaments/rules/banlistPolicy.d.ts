import { type BanlistPolicy, type TournamentBanlistCard } from "@aegis/shared";
/**
 * Resolves a `BanlistPolicy` to the concrete card list frozen onto a tournament at creation.
 *
 * The set→release-date table is the one the card pool already owns (`PRODUCT_RELEASES` in
 * `packages/shared/src/cards/cardPool.ts`, exposed as `releaseDateForSet`); no second table is
 * introduced, so a set can never be legal for the pool and unknown to the banlist at the same time.
 */
export declare class UnknownBanlistSetError extends Error {
    readonly setId: string;
    constructor(setId: string);
}
/** The date a `current` policy resolves at, as the `YYYY-MM-DD` string `banlistAsOf` expects. */
export declare function banlistDateOf(createdAt: number): string;
/** The canonical spelling of a set id, so `bt7` and `BT7` freeze one identical policy. */
export declare function normalizeSetId(setId: string): string;
/**
 * The release date of the collection a `as_of_set` policy names, or undefined when the set has no
 * verified date — including `P`, whose promos release per card rather than as one product.
 */
export declare function banlistDateForSet(setId: string): string | undefined;
/** The policy as it is frozen on the tournament: same meaning, one canonical spelling. */
export declare function normalizeBanlistPolicy(policy: BanlistPolicy): BanlistPolicy;
/**
 * The restrictions in force under `policy`, sorted by card id so the frozen snapshot is byte-stable.
 * Throws {@link UnknownBanlistSetError} for an `as_of_set` policy naming a set we have no date for;
 * callers that need a reason code instead should validate the policy first.
 */
export declare function resolveBanlistPolicy(policy: BanlistPolicy, createdAt: number): TournamentBanlistCard[];
//# sourceMappingURL=banlistPolicy.d.ts.map