import type { GameState, Seat } from "@aegis/shared";
import type { DigivolveCheck, DigivolveIntent } from "#api/engine/actions/digivolve";
export declare const digivolveValidatorByState: WeakMap<GameState, (seat: Seat, intent: DigivolveIntent) => DigivolveCheck>;
//# sourceMappingURL=digivolveValidatorByState.d.ts.map