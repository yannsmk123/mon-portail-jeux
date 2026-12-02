import catalog from "#api/bot/evolution/programs/human-panel-v2.json" with { type: "json" };
import { defaultTurnPlannerParameters, } from "#api/bot/evolution/defaultTurnPlannerParameters";
import { parseHeuristic } from "#api/bot/evolution/heuristic";
const WEIGHT_NAMES = Object.keys(defaultTurnPlannerParameters.weights);
function isPositiveInteger(value) {
    return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}
function parsePlannerWeights(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new Error("Human panel planner weights must be an object");
    }
    const entries = Object.entries(value);
    if (entries.length !== WEIGHT_NAMES.length || entries.some(([name]) => !WEIGHT_NAMES.includes(name))) {
        throw new Error(`Human panel planner weights must be exactly: ${WEIGHT_NAMES.join(", ")}`);
    }
    if (entries.some(([, weight]) => typeof weight !== "number" || !Number.isFinite(weight))) {
        throw new Error("Human panel planner weights must be finite numbers");
    }
    return Object.freeze(Object.fromEntries(entries));
}
function parsePlannerParameters(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        throw new Error("Human panel planner parameters must be an object");
    }
    const { depth, beam, weights } = value;
    if (!isPositiveInteger(depth) || !isPositiveInteger(beam)) {
        throw new Error("Human panel planner depth and beam must be positive integers");
    }
    return Object.freeze({ depth, beam, weights: parsePlannerWeights(weights) });
}
function parseHumanPanelCatalog(value) {
    if (value.schemaVersion !== 1) {
        throw new Error("Unsupported human panel program version");
    }
    const program = parseHeuristic(value.program);
    if (program.basePolicy !== undefined) {
        throw new Error("The human panel program must score actions without a base policy");
    }
    return { program, planner: parsePlannerParameters(value.planner) };
}
export const humanPanelProgram = parseHumanPanelCatalog(catalog);
