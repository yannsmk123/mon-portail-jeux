import type { CardDefinition } from "./types.js";
type ReleaseDate = `${number}-${number}-${number}`;
type CardReference = Readonly<Pick<CardDefinition, "cardId" | "set">>;
/**
 * The verified English release date for a product (`BT10`, `EX5`, `ST1`, …), if we have one.
 * `P` has no single date — promos release per card — so it resolves to undefined.
 */
export declare function releaseDateForSet(setId: string): ReleaseDate | undefined;
/** The verified English release date for a card, if we have one. */
export declare function releaseDateForCard(card: CardReference): ReleaseDate | undefined;
/**
 * Whether `card` belongs to a product that has not released yet (its verified date is
 * strictly after `asOf`, defaulting to today). Cards with no verified date (nothing in
 * {@link PRODUCT_RELEASES}/{@link PROMO_RELEASE_DATES}) are treated as already released —
 * this predicate exists to gate a specific announced-but-unreleased product (e.g. EX13
 * ahead of its 2026-10-02 street date), not to silently hide every uncatalogued card.
 */
export declare function isBetaOnlyCard(card: CardReference, asOf?: string): boolean;
/** The committed promo-card inventory for a named product, in catalog order. */
export declare function promoProductCardIds(productLabel: string): string[];
/** Every non-promo product, oldest release first. */
export declare function allProductLabels(): string[];
/**
 * The newest product already in stores, which is what a tournament block defaults to.
 * A product with a future release date is excluded so the default never names a set
 * players cannot buy yet.
 */
export declare function latestReleasedProductLabel(asOf?: string): string;
export {};
//# sourceMappingURL=cardPool.d.ts.map