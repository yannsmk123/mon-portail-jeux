import type { Intent } from "@aegis/shared/protocol/intents";
import type { Seat } from "@aegis/shared/schema/enums";
import type { GameEngine } from "#api/engine/GameEngine";
import type { BotPolicy } from "#api/bot/policy";
import type { HeuristicProgram } from "#api/bot/evolution/heuristic";
import type { RecordedResidualChoice } from "#api/bot/evolution/RecordedResidualChoice";
export declare function createRecordedResidualPolicy(input: {
    engine: GameEngine;
    seat: Seat;
    seed: number;
    program: HeuristicProgram;
    choose: (choice: RecordedResidualChoice) => Promise<Intent>;
    onDecision?: (trace: unknown) => void;
}): BotPolicy<Intent | Promise<Intent>>;
//# sourceMappingURL=createRecordedResidualPolicy.d.ts.map