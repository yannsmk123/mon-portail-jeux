import { RankedTier } from "#shared/ranked/RankedTier";
export function getRankedTier(rating) {
    return (Object.values(RankedTier)
        .reverse()
        .find((tier) => rating >= tier.minimum)?.value ?? RankedTier.BRONZE.value);
}
//# sourceMappingURL=getRankedTier.js.map