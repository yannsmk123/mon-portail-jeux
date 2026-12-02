import { recordCompetitiveFacts } from "#api/ranked/recordCompetitiveFacts";
import { TOURNAMENT_GAME_FACT_PREFIX } from "#api/ranked/archetypes/TOURNAMENT_GAME_FACT_PREFIX";
export async function recordTournamentGameFacts({ db, game, series, result, finishedAt }) {
    const [first, second] = game.deckSnapshots;
    const [account0, account1] = series.participantAccountIds;
    if (!first || !second || !account0 || !account1 || result === "voided") {
        return;
    }
    const tournament = (await db.query("SELECT format FROM tournaments WHERE id=$1", [series.tournamentId])).rows[0];
    if (!tournament) {
        return;
    }
    let winnerAccountId = null;
    if (result === "participant0") {
        winnerAccountId = account0;
    }
    if (result === "participant1") {
        winnerAccountId = account1;
    }
    await recordCompetitiveFacts({
        db,
        matchId: `${TOURNAMENT_GAME_FACT_PREFIX}${game.id}`,
        roomId: game.roomId ?? game.id,
        origin: "tournament",
        format: tournament.format,
        accountIds: [account0, account1],
        decks: [
            { deckId: first.deckId, deckName: first.name, mainDeck: first.mainDeck, eggDeck: first.eggDeck },
            { deckId: second.deckId, deckName: second.name, mainDeck: second.mainDeck, eggDeck: second.eggDeck },
        ],
        winnerAccountId,
        finishedAt,
    });
}
