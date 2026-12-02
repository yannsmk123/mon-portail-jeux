import { DEFAULT_BOT_PROFILE } from "#api/bot/profiles";
export function createStyledPlannerParameters({ parameters, profile }) {
    const baseline = DEFAULT_BOT_PROFILE.weights;
    return {
        ...parameters,
        weights: {
            ...parameters.weights,
            memoryGiven: (parameters.weights.memoryGiven * profile.weights.memoryHandover) / baseline.memoryHandover,
            opponentSecurity: (parameters.weights.opponentSecurity * profile.weights.securityAttack) / baseline.securityAttack,
            opponentBoardDp: (parameters.weights.opponentBoardDp * profile.weights.removal) / baseline.removal,
            ownBoardDp: (parameters.weights.ownBoardDp * profile.weights.playBody) / baseline.playBody,
        },
    };
}
