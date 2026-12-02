import type { CreateTournamentCircuitInput } from "@aegis/shared/tournaments/circuits/TournamentCircuitContracts";
import { type ValidatedTournament } from "#api/tournaments/rules/validation";
export type CircuitValidationError = {
    code: string;
    field: string;
};
export type ValidatedTournamentCircuit = {
    input: CreateTournamentCircuitInput;
    firstOccurrenceAt: number;
    tournament: ValidatedTournament;
};
export type CircuitValidationResult = {
    ok: true;
    value: ValidatedTournamentCircuit;
} | {
    ok: false;
    errors: CircuitValidationError[];
};
export declare function validateCreateTournamentCircuit(input: CreateTournamentCircuitInput, now: number): CircuitValidationResult;
//# sourceMappingURL=validateCreateTournamentCircuit.d.ts.map