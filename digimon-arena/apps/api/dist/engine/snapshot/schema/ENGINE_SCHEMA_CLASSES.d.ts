import { AppFusionRoute, CardInstance, DigivolveRoute, DnaDigivolveRoute } from "@aegis/shared/schema/CardInstance";
import { CombatWindow, GameState, ManualTable, PendingDecision, SeriesState } from "@aegis/shared/schema/GameState";
import { Permanent } from "@aegis/shared/schema/Permanent";
import { PlayerState, SecurityCardView } from "@aegis/shared/schema/PlayerState";
export declare const ENGINE_SCHEMA_CLASSES: readonly [{
    readonly key: "schema-card-instance";
    readonly constructor: typeof CardInstance;
}, {
    readonly key: "schema-permanent";
    readonly constructor: typeof Permanent;
}, {
    readonly key: "schema-player-state";
    readonly constructor: typeof PlayerState;
}, {
    readonly key: "schema-game-state";
    readonly constructor: typeof GameState;
}, {
    readonly key: "schema-security-card-view";
    readonly constructor: typeof SecurityCardView;
}, {
    readonly key: "schema-pending-decision";
    readonly constructor: typeof PendingDecision;
}, {
    readonly key: "schema-combat-window";
    readonly constructor: typeof CombatWindow;
}, {
    readonly key: "schema-series-state";
    readonly constructor: typeof SeriesState;
}, {
    readonly key: "schema-manual-table";
    readonly constructor: typeof ManualTable;
}, {
    readonly key: "schema-app-fusion-route";
    readonly constructor: typeof AppFusionRoute;
}, {
    readonly key: "schema-digivolve-route";
    readonly constructor: typeof DigivolveRoute;
}, {
    readonly key: "schema-dna-digivolve-route";
    readonly constructor: typeof DnaDigivolveRoute;
}];
//# sourceMappingURL=ENGINE_SCHEMA_CLASSES.d.ts.map