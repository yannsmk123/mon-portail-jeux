import { isDeckFormat } from "@aegis/shared/deckFormat";
import { REPLAY_FORMAT, } from "#api/replays/inputs/types";
export function createMatchReplayRecorder({ seed, firstSeat, state }) {
    const deckFormat = state.format;
    if (!isDeckFormat(deckFormat)) {
        throw new Error(`Bot match replay requires a known deck format: ${deckFormat}`);
    }
    const rules = { deckFormat, unlimited: state.unlimited, betaBattle: false };
    const inputs = [];
    const decks = [];
    let stateVersion = 0;
    let engineEvents = 0;
    let batch;
    let batchDepth = 0;
    function closeBatch() {
        const closing = batch;
        batch = undefined;
        if (closing !== undefined && closing.emitted > 0) {
            stateVersion += 1;
        }
    }
    function withBatch(run) {
        const opened = batch ?? (batch = { emitted: 0 });
        batchDepth += 1;
        try {
            return run();
        }
        finally {
            batchDepth -= 1;
            if (batchDepth === 0 && batch === opened) {
                closeBatch();
            }
        }
    }
    function noteEvent() {
        engineEvents += 1;
        if (batch === undefined) {
            const implicit = (batch = { emitted: 0 });
            queueMicrotask(() => {
                if (batchDepth === 0 && batch === implicit) {
                    closeBatch();
                }
            });
        }
        batch.emitted += 1;
    }
    function getPlacement() {
        return { stateVersion, engineEvents };
    }
    function seatPlayer(seat, deck, run, deckRules = {}) {
        const placement = getPlacement();
        const recorded = structuredClone(deck);
        withBatch(run);
        decks[seat] = recorded;
        inputs.push({
            kind: "seat",
            seat,
            deck: structuredClone(recorded),
            deckRules: structuredClone(deckRules),
            bot: true,
            ...placement,
        });
    }
    function startMatch(run) {
        const placement = getPlacement();
        withBatch(run);
        inputs.push({ kind: "startMatch", ...placement });
    }
    function applyIntent(seat, intent, run) {
        const input = { kind: "intent", seat, intent: structuredClone(intent), ...getPlacement() };
        inputs.push(input);
        try {
            const result = withBatch(run);
            input.ok = result.ok;
            if (!result.ok) {
                input.reason = result.reason;
            }
            return result;
        }
        catch (error) {
            input.threw = true;
            throw error;
        }
    }
    function buildRecord() {
        if (decks[0] === undefined || decks[1] === undefined) {
            throw new Error("Bot match replay requires both seats");
        }
        return {
            format: REPLAY_FORMAT,
            matchId: `bot-match-${seed}`,
            seed,
            ...(firstSeat === undefined ? {} : { firstSeat }),
            rules: { ...rules },
            seats: [
                { deck: structuredClone(decks[0]), bot: true },
                { deck: structuredClone(decks[1]), bot: true },
            ],
            inputs: structuredClone(inputs),
        };
    }
    const cursor = { nextInputIndex: () => inputs.length };
    return { noteEvent, seatPlayer, startMatch, applyIntent, buildRecord, cursor };
}
