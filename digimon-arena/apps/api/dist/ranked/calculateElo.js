export function calculateElo({ rating, opponentRating, score }) {
    const expected = 1 / (1 + 10 ** ((opponentRating - rating) / 400));
    return Math.max(0, Math.round(rating + 32 * (score - expected)));
}
