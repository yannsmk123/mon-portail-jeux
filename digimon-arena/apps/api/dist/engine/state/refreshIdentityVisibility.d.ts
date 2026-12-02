import type { StateView } from "@colyseus/schema";
import type { GameState } from "@aegis/shared/schema/GameState";
import type { Seat } from "@aegis/shared/schema/enums";
type Params = {
    view: StateView;
    state: GameState;
    seat: Seat | undefined;
};
export declare function refreshIdentityVisibility({ view, state, seat }: Params): void;
export {};
//# sourceMappingURL=refreshIdentityVisibility.d.ts.map