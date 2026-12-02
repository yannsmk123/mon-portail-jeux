import { DEFAULT_BOT_PROFILE } from "#api/bot/profiles";
export function createStyledHeuristicProgram({ program, profile }) {
    const baseline = DEFAULT_BOT_PROFILE.weights;
    const weights = profile.weights;
    const ratios = {
        attackPlayer: weights.securityAttack / baseline.securityAttack,
        attackWinningBattle: weights.removal / baseline.removal,
        attackLosingBattle: weights.loss / baseline.loss,
        handover: weights.memoryHandover / baseline.memoryHandover,
        playBody: weights.playBody / baseline.playBody,
        playTamer: weights.tamer / baseline.tamer,
        playOption: weights.option / baseline.option,
        dpGain: weights.dpGain / baseline.dpGain,
        levelGain: weights.levelGain / baseline.levelGain,
    };
    return {
        ...program,
        rules: program.rules.map((rule) => ({ ...rule, weight: rule.weight * (ratios[rule.feature] ?? 1) })),
    };
}
