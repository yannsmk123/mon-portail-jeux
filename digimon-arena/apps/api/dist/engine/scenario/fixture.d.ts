import { GameState } from "@aegis/shared";
export type { ScenarioFixture, ScenarioReferences } from "./types.js";
import type { ScenarioFixture, ScenarioReferences } from "./types.js";
import type { Decklist } from "../setup.js";
/** Bind cards dealt from optional staged decks while keeping the fixture's recorded pile order. */
export declare function bindScenarioDecks(fixture: ScenarioFixture, decks?: readonly [Decklist, Decklist]): ScenarioFixture;
/** Check local authoring errors before clearing the receiving board. */
export declare function validateScenarioFixture(fixture: ScenarioFixture): void;
export declare function arrangeScenarioTurn(state: GameState, fixture: ScenarioFixture): void;
/** Materialize fresh identities on each board, preserving the seated players and visibility ports. */
export declare function layScenarioFixture(state: GameState, value: ScenarioFixture, decks?: readonly [Decklist, Decklist], preservePhase?: boolean): ScenarioReferences;
/** References are deterministic and can be obtained before a browser room starts. */
export declare function scenarioReferences(fixture: ScenarioFixture): ScenarioReferences;
//# sourceMappingURL=fixture.d.ts.map