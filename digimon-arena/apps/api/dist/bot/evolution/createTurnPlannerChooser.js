import { chooseHeuristic } from "#api/bot/evolution/heuristic";
import { defaultTurnPlannerParameters, } from "#api/bot/evolution/defaultTurnPlannerParameters";
import { planMainTurn } from "#api/bot/evolution/planMainTurn";
export function createTurnPlannerChooser(input) {
    const parameters = input.parameters ?? defaultTurnPlannerParameters;
    return (window) => window.kind === "main" && window.actions.length > 1
        ? planMainTurn({ program: input.program, window, parameters }).index
        : chooseHeuristic(input.program, window, input.seed ?? 0);
}
