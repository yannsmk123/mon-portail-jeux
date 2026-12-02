import { serializeScenarioFixture } from "./serialize.js";
import { layScenarioFixture, scenarioReferences } from "./fixture.js";
// Supplied by local tooling in the server process, never by a client's join payload.
let fixture;
/** A development room accepts only the fixture configured in its server process. */
export function isLocalScenarioEntry(value) {
    return value === "local-fixture" && hasLocalScenario();
}
export function configureLocalScenario(value) {
    if (process.env.NODE_ENV === "production")
        throw new Error("Local scenarios are unavailable in production");
    const references = scenarioReferences(value);
    fixture = serializeScenarioFixture(value);
    return references;
}
export function clearLocalScenario() {
    fixture = undefined;
}
export function hasLocalScenario() {
    return fixture !== undefined && process.env.NODE_ENV !== "production";
}
export function layLocalScenario(state) {
    if (!hasLocalScenario() || !fixture)
        throw new Error("No local scenario fixture configured");
    layScenarioFixture(state, fixture);
}
/** Freeze per-room data independently of subsequent local runs. */
export function getLocalScenario() {
    if (!hasLocalScenario() || !fixture)
        throw new Error("No local scenario fixture configured");
    return structuredClone(fixture);
}
