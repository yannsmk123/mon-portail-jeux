import { defaultBotProgram } from "#api/bot/defaultBotProgram";
import { createResidualPolicy } from "#api/bot/evolution/residualPolicy";
import { humanPanelProgram } from "#api/bot/experiment/humanPanelProgram";
import { BOT_LEVEL_CONFIGS } from "#api/bot/levels/BOT_LEVEL_CONFIGS";
import { createStyledPlannerParameters } from "#api/bot/levels/createStyledPlannerParameters";
import { createLevelProfile } from "#api/bot/levels/createLevelProfile";
import { levelTemperature } from "#api/bot/levels/levelTemperature";
import { createEvaluationPolicy } from "#api/bot/policy";
export function createAuditedLevelPolicy({ difficulty, style, engine, seat, deck, seed, onDecisionAnswer, }) {
    const config = BOT_LEVEL_CONFIGS[difficulty];
    const profile = createLevelProfile({ difficulty, style });
    if (!config.usesResidual) {
        return createEvaluationPolicy({
            profile,
            seed,
            temperature: levelTemperature({ difficulty, style }),
            topK: config.topK,
            onDecisionAnswer,
        });
    }
    return createResidualPolicy({
        engine,
        seat,
        seed,
        profile,
        program: defaultBotProgram({ deck }).program,
        onDecisionAnswer,
        ...(config.usesTurnPlanner
            ? { planner: createStyledPlannerParameters({ parameters: humanPanelProgram.planner, profile }) }
            : {}),
    });
}
