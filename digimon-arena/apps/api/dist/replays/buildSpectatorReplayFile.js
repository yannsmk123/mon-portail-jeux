import { SPECTATOR_REPLAY_SEAT } from "@aegis/shared/replays/spectatorReplaySeat";
export function buildSpectatorReplayFile({ replay, hiddenIdentities, sharedDeckSeats = [], }) {
    const closedSeat = (seat) => hiddenIdentities[seat] === true || sharedDeckSeats[seat] !== true;
    const players = replay.players.map((name, seat) => (hiddenIdentities[seat] ? `Player ${seat + 1}` : name));
    const visibleHandSeats = [0, 1].filter((seat) => !closedSeat(seat));
    const copy = {
        ...replay,
        viewerSeat: SPECTATOR_REPLAY_SEAT,
        visibleHandSeats,
        players,
        ...(replay.decks
            ? { decks: replay.decks.map((deck, seat) => (closedSeat(seat) ? null : deck)) }
            : {}),
        ...(replay.deckIcons
            ? {
                deckIcons: replay.deckIcons.map((icon, seat) => (closedSeat(seat) ? null : icon)),
            }
            : {}),
        frames: replay.frames.map((frame) => ({
            ...frame,
            state: {
                ...frame.state,
                players: frame.state.players.map((player) => ({
                    ...player,
                    ...(closedSeat(player.seat) ? { hand: [] } : {}),
                    spectatorNamesJson: "[]",
                    manualInspectionJson: "[]",
                    ...(hiddenIdentities[player.seat] ? { displayName: players[player.seat], avatarId: "", avatarUrl: "" } : {}),
                })),
            },
            events: frame.events.filter((event) => event.kind !== "finalReveal"),
        })),
    };
    const { decks: _decks, frames: _frames, format: _format, version: _version, viewerSeat: _viewerSeat, visibleHandSeats: _visibleHandSeats, ...summary } = copy;
    return { summary, json: JSON.stringify(copy) };
}
