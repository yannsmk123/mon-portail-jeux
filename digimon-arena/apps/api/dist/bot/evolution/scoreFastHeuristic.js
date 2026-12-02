import { matchesHeuristicCondition } from "#api/bot/evolution/matchesHeuristicCondition";
export function scoreFastHeuristic(program, features, kind, sourceCardId, observation) {
    let score = 0;
    for (const rule of program.rules) {
        const condition = rule.when;
        const matches = matchesHeuristicCondition({ condition, features, kind, sourceCardId, observation });
        score += matches ? features[rule.feature] * rule.weight : 0;
    }
    return score;
}
