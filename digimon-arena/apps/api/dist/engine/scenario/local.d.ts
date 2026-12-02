import type { GameState } from "@aegis/shared";
import { type ScenarioFixture } from "./fixture.js";
export type LocalScenarioEntry = "local-fixture";
/** A development room accepts only the fixture configured in its server process. */
export declare function isLocalScenarioEntry(value: unknown): value is LocalScenarioEntry;
export declare function configureLocalScenario(value: ScenarioFixture): import("./types.js").ScenarioReferences;
export declare function clearLocalScenario(): void;
export declare function hasLocalScenario(): boolean;
export declare function layLocalScenario(state: GameState): void;
/** Freeze per-room data independently of subsequent local runs. */
export declare function getLocalScenario(): ScenarioFixture;
//# sourceMappingURL=local.d.ts.map