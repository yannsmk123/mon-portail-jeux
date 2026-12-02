import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
import type { MatchReplayCursor } from "#api/bot/createMatchReplayRecorder";
import type { ExposureDecision } from "#api/bot/evolution/createHeuristicExposureChooser";
import type { ReplayRecord } from "#api/replays/inputs/types";
export type ChangedPosition = {
    inputIndex: number;
    seat: Seat;
    information: string;
    turn: number;
    candidateAction: number;
    baselineAction: number;
};
type Params = {
    engine: GameEngine;
    seat: Seat;
    replay: MatchReplayCursor;
};
export declare function createChangedPositionTracker({ engine, seat, replay }: Params): {
    observe: ({ window, candidate, baseline }: ExposureDecision) => void;
    getPositions: (record: ReplayRecord) => ChangedPosition[];
    skipped: {
        unmapped: number;
        unrecorded: number;
    };
};
export {};
//# sourceMappingURL=createChangedPositionTracker.d.ts.map