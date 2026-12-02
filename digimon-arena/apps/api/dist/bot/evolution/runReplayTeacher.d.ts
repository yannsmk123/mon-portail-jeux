import type { Seat } from "@aegis/shared/schema/enums";
import type { ReplayRecord } from "#api/replays/inputs/types";
import { type HeuristicProgram } from "#api/bot/evolution/heuristic";
type Params = {
    record: ReplayRecord;
    inputIndex: number;
    seat: Seat;
    expectedInformation: string;
    program: HeuristicProgram;
    seed: number;
    signal?: AbortSignal;
};
export declare function runReplayTeacher(input: Params): Promise<{
    context: {
        observation: import("../training/observation.js").TrainingObservation;
        actions: {
            index: number;
            label: string;
            features: Record<"accept" | "activate" | "appFusion" | "assembly" | "attackLosingBattle" | "attackPlayer" | "attackWinningBattle" | "baselineScore" | "bias" | "block" | "breedingGrowth" | "cost" | "costUncertain" | "criticalBlock" | "decisionCost" | "decisionDraw" | "decisionEvolution" | "decisionMemory" | "decisionPlay" | "decisionRecovery" | "decisionRemoval" | "decisionUncertain" | "decisionUnsuspend" | "deploy" | "digiXros" | "digivolve" | "dnaDigivolve" | "dpGain" | "finish" | "freeActivation" | "handover" | "hatch" | "lethal" | "levelGain" | "link" | "materials" | "openingRookie" | "opponentBodies" | "opponentHandCount" | "opponentSecurity" | "opponentTrashCount" | "ownHandCount" | "ownSecurity" | "ownTrashCount" | "pass" | "paymentCard" | "paymentDraw" | "paymentDuplicate" | "paymentMemory" | "paymentRecovery" | "paymentStarter" | "paymentValue" | "playBody" | "playOption" | "playTamer" | "readyAttackers" | "securityChecks" | "selectionDuplicate" | "selectionGain" | "selectionLoss" | "selectionNoop" | "selectionRookie" | "sourceDp" | "sourceInHand" | "sourceInTrash" | "sourceLevel" | "sourceOnBoard" | "sourceOpponent" | "sourceValue" | "targetDp" | "turn", number>;
            card: {
                cardId: string | undefined;
                name: string;
                effect: string | undefined;
                inherited: string | undefined;
            } | undefined;
        }[];
    };
    search: import("#api/bot/evolution/mcts").SearchReport;
    baseline: number;
    alternative: number | null;
    preference: null;
}>;
export {};
//# sourceMappingURL=runReplayTeacher.d.ts.map