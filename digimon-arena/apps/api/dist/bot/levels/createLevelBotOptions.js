import { Phase } from "@aegis/shared";
import { createSeenOpponentCardsTracker } from "#api/bot/evolution/createSeenOpponentCardsTracker";
import { defaultBotProgram } from "#api/bot/defaultBotProgram";
import { createResidualPolicy } from "#api/bot/evolution/residualPolicy";
import { humanPanelProgram } from "#api/bot/experiment/humanPanelProgram";
import { createLiveSearchPolicy } from "#api/bot/search/createLiveSearchPolicy";
import { resolveLevelConfig } from "#api/bot/levels/resolveLevelConfig";
import { createStyledPlannerParameters } from "#api/bot/levels/createStyledPlannerParameters";
import { createLevelProfile } from "#api/bot/levels/createLevelProfile";
import { LEVEL_SEARCH_POLICY_TIMEOUT_MS } from "#api/bot/levels/LEVEL_SEARCH_POLICY_TIMEOUT_MS";
import { createEvaluationPolicy } from "#api/bot/policy";
import { breedingActions, mainActions, mainActionReady } from "#api/bot/training/actions";
export function createLevelBotOptions({ difficulty, style, engine, seat, deck, seed, searchTiming, }) {
    const config = resolveLevelConfig({ difficulty, style });
    const profile = createLevelProfile({ difficulty, style });
    const seenCards = createSeenOpponentCardsTracker({ observer: seat });
    const program = defaultBotProgram({ deck }).program;
    const standardPolicy = createEvaluationPolicy({
        profile,
        seed,
        temperature: 0,
        topK: 1,
    });
    const residualPolicy = createResidualPolicy({
        engine,
        seat,
        seed,
        profile,
        program,
        ...(config.usesTurnPlanner
            ? {
                planner: createStyledPlannerParameters({ parameters: humanPanelProgram.planner, profile }),
            }
            : {}),
    });
    const configuredPolicy = createEvaluationPolicy({
        profile,
        seed,
        temperature: config.temperature,
        topK: config.topK,
    });
    function withSeenCards(basePolicy) {
        return {
            ...basePolicy,
            observeEvent(event) {
                basePolicy.observeEvent?.(event);
                seenCards.observeEvent(event);
            },
            getSeenOpponentCards: seenCards.snapshot,
        };
    }
    const seenConfiguredPolicy = withSeenCards(configuredPolicy);
    const seenStandardPolicy = withSeenCards(standardPolicy);
    const seenResidualPolicy = withSeenCards(residualPolicy);
    const policy = config.searchSimulations > 0
        ? createLiveSearchPolicy({
            engine,
            seat,
            policy: config.usesResidual ? seenResidualPolicy : seenStandardPolicy,
            fallbackPolicy: seenStandardPolicy,
            profile,
            searchProfile: createLevelProfile({ difficulty, style: config.searchStyle }),
            program,
            seed,
            simulations: config.searchSimulations,
            candidateLimit: config.searchCandidateLimit,
            maxDurationMs: searchTiming?.searchBudgetMs ?? config.searchBudgetMs,
            ...(searchTiming === undefined ? {} : { decisionDeadlineMs: searchTiming.decisionDeadlineMs }),
            getSeenOpponentCards: seenCards.snapshot,
        })
        : config.usesResidual
            ? seenResidualPolicy
            : seenConfiguredPolicy;
    return {
        rebindEngine: (nextEngine) => createLevelBotOptions({ difficulty, style, engine: nextEngine, seat, deck, seed, searchTiming }),
        difficulty,
        profile,
        seed,
        policy: { ...policy, name: `level:${difficulty}:${style}:${policy.name}` },
        ...(config.searchSimulations === 0
            ? {}
            : { policyTimeoutMs: searchTiming?.policyTimeoutMs ?? LEVEL_SEARCH_POLICY_TIMEOUT_MS }),
        minThinkMs: config.minThinkMs,
        maxThinkMs: config.maxThinkMs,
        canChooseMainAction: () => mainActionReady(engine),
        getLegalCandidateCount: () => engine.state.phase === Phase.Breeding
            ? breedingActions(engine, seat).length
            : mainActions(engine, seat, { includeSpecialActions: true, digiXrosValidationBudget: 256 }).length,
    };
}
