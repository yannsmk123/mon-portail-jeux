import type { Intent, IntentResult } from "@aegis/shared/protocol/intents";
import type { Seat } from "@aegis/shared/schema/enums";
import type { GameState } from "@aegis/shared/schema/GameState";
import { type ReplayDeck, type ReplayDeckRules, type ReplayRecord } from "#api/replays/inputs/types";
export type MatchReplayCursor = {
    nextInputIndex(): number;
};
type Params = {
    seed: number;
    firstSeat?: Seat;
    state: GameState;
};
export declare function createMatchReplayRecorder({ seed, firstSeat, state }: Params): {
    noteEvent: () => void;
    seatPlayer: (seat: Seat, deck: ReplayDeck, run: () => void, deckRules?: ReplayDeckRules) => void;
    startMatch: (run: () => void) => void;
    applyIntent: (seat: Seat, intent: Intent, run: () => IntentResult) => IntentResult;
    buildRecord: () => ReplayRecord;
    cursor: MatchReplayCursor;
};
export {};
//# sourceMappingURL=createMatchReplayRecorder.d.ts.map