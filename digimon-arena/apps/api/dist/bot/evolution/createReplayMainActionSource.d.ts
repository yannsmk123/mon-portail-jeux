import type { Seat } from "@aegis/shared/schema/enums";
import type { TrainingAction } from "#api/bot/training/actions";
export declare function createReplayMainActionSource(input: {
    seat: Seat;
    prefix: readonly {
        seat: Seat;
        kind: string;
        mainActions?: readonly TrainingAction[];
    }[];
    cursor: () => number;
    enabled: boolean;
    onReuse: () => void;
    onEnumeration: () => void;
}): () => TrainingAction[] | undefined;
//# sourceMappingURL=createReplayMainActionSource.d.ts.map