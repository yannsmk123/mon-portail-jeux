import { ArtRegion } from "#shared/cards/ArtRegion";
export function artRegionOf(artId) {
    return Object.values(ArtRegion).find((region) => artId.endsWith(region.suffix));
}
//# sourceMappingURL=artRegionOf.js.map