import { createStyledPlannerParameters } from "#api/bot/levels/createStyledPlannerParameters";
import { BotStyle } from "@aegis/shared/bot/BotStyle";
import { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import { createStyledHeuristicProgram } from "#api/bot/levels/createStyledHeuristicProgram";
import { defaultBotProgram } from "#api/bot/defaultBotProgram";
import { createResidualPolicy } from "#api/bot/evolution/residualPolicy";
import { createEvaluationPolicy } from "#api/bot/policy";
import { resolveBotProfile } from "#api/bot/profiles";
import { createTurnPlannerChooser } from "#api/bot/evolution/createTurnPlannerChooser";
import { chooseHeuristic } from "#api/bot/evolution/heuristic";
import { BotArm } from "#api/bot/experiment/BotArm";
import { createFallbackBotPolicy } from "#api/bot/experiment/createFallbackBotPolicy";
import { humanPanelProgram } from "#api/bot/experiment/humanPanelProgram";
import { mainActionReady } from "#api/bot/training/actions";
import { createAsyncTrainingPolicy } from "#api/bot/training/policy";
const CANDIDATE_TIMEOUT_MS = 1_000;
function createCandidateChooser(usesPlanner, seed, profile) {
    const program = createStyledHeuristicProgram({ program: humanPanelProgram.program, profile });
    const planner = createStyledPlannerParameters({ parameters: humanPanelProgram.planner, profile });
    if (usesPlanner) {
        return createTurnPlannerChooser({ program, seed, parameters: planner });
    }
    return (window) => chooseHeuristic(program, window, seed);
}
function findArmEntry(arm) {
    const entry = Object.values(BotArm).find((candidate) => candidate.value === arm);
    if (entry === undefined) {
        throw new Error(`Unknown bot experiment arm: ${arm}`);
    }
    return entry;
}
export function createBotArmOptions({ arm, engine, seat, deck, onFallback, style = BotStyle.BALANCED.value, }) {
    if (arm === BotArm.LEGACY.value) {
        return undefined;
    }
    const entry = findArmEntry(arm);
    if (!entry.usesCandidate) {
        const seed = engine.hooks.seed + seat * 7919;
        const profile = resolveBotProfile(style);
        const { program, specialized } = defaultBotProgram({ deck });
        const policy = createResidualPolicy({ engine, seat, seed, profile, program });
        return {
            difficulty: BotDifficulty.STANDARD.value,
            profile,
            seed,
            policy: { ...policy, name: `${specialized ? "validated-pilot" : "certified"}:${program.title}` },
            rebindEngine: (nextEngine) => createBotArmOptions({ arm, engine: nextEngine, seat, deck, onFallback, style }),
            canChooseMainAction: () => mainActionReady(engine),
        };
    }
    const seed = engine.hooks.seed + seat * 7919;
    const standard = createEvaluationPolicy({ profile: resolveBotProfile(style), seed });
    const choose = createCandidateChooser(entry.usesPlanner, seed, resolveBotProfile(style));
    const candidate = createAsyncTrainingPolicy(engine, seat, async (window) => choose(window));
    return {
        seed,
        policy: createFallbackBotPolicy({
            name: `experiment:${arm}:${humanPanelProgram.program.title}`,
            candidate,
            standard,
            onFallback,
        }),
        rebindEngine: (nextEngine) => createBotArmOptions({ arm, engine: nextEngine, seat, deck, onFallback, style }),
        canChooseMainAction: () => mainActionReady(engine),
        policyTimeoutMs: CANDIDATE_TIMEOUT_MS,
    };
}
