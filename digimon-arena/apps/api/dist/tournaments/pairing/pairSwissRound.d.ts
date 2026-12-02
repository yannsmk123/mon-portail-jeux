import type { PairingReason } from "@aegis/shared";
export type PairingParticipant = {
    id: string;
    seed: number | null;
    points: number;
    opponentIds: readonly string[];
    byeCount: number;
};
export type SwissPairing = {
    participant0Id: string;
    participant1Id: string;
    reason: PairingReason;
};
export type SwissBye = {
    participantId: string;
    reason: PairingReason;
};
export type SwissPairingResult = {
    roundNumber: number;
    pairings: SwissPairing[];
    bye: SwissBye | null;
    rematchRelaxed: boolean;
    rematchCount: number;
    pairDownCount: number;
    scoreDifference: number;
    scoreDifferenceOptimal: boolean;
    budgetExhausted: boolean;
    searchSteps: number;
};
export type SwissPairingErrorCode = "no_participants" | "duplicate_participant" | "invalid_round_number";
export type SwissPairingError = {
    code: SwissPairingErrorCode;
    message: string;
};
export type SwissPairingOutcome = {
    ok: true;
    result: SwissPairingResult;
} | {
    ok: false;
    error: SwissPairingError;
};
export type SwissPairingInput = {
    participants: readonly PairingParticipant[];
    roundNumber: number;
    seed: string;
};
export declare const MAX_SEARCH_STEPS = 200000;
export declare const MAX_ATTEMPT_STEPS = 4000;
export declare const MAX_IMPROVEMENT_STEPS = 20000;
export declare const MAX_CAPPED_LEVELS = 2;
export declare function pairSwissRound(input: SwissPairingInput): SwissPairingOutcome;
//# sourceMappingURL=pairSwissRound.d.ts.map