import { setupEngine, type SeatSpec } from "../../engine/testkit/harness.js";
type Setup = ReturnType<typeof setupEngine>;
/** Seat 1 holds BT17-087 [Marcus Damon] in hand on top of `markerSeat`; seat 0 is `placerSeat`. */
export declare function boardWithOpposingMarcus(placerSeat: SeatSpec, markerSeat: SeatSpec, preferred: string[]): Setup;
/** Seat 1 plays Marcus, whose [On Play] treats it as a 3000 DP Blocker Digimon, then hands the turn back. */
export declare function playOpposingMarcusAsDigimon(s: Setup): Promise<void>;
/**
 * With BT12-038 [GeoGreymon] as Marcus's bottom digivolution card: suspending Marcus fires
 * GeoGreymon's inherited -2000 DP on `placer` while Marcus is a Digimon, and does nothing
 * once Marcus's Digimon status ends.
 */
export declare function expectGeoGreymonInheritedOnlyWhileMarcusIsDigimon(s: Setup, geoInstanceId: string, placer: string): Promise<void>;
export {};
//# sourceMappingURL=marcusInherited.testSupport.d.ts.map