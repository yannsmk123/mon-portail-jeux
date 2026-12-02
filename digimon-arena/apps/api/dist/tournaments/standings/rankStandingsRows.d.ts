import type { LedgerEntry } from "@aegis/shared";
import type { StandingsDetailRow, StandingsTiebreaker } from "#api/tournaments/standings/computeStandings";
type Params = {
    rows: readonly StandingsDetailRow[];
    ledger: readonly LedgerEntry[];
    tiebreakers: readonly StandingsTiebreaker[];
    drawSeed: string;
};
export declare function rankStandingsRows({ rows, ledger, tiebreakers, drawSeed }: Params): StandingsDetailRow[];
export {};
//# sourceMappingURL=rankStandingsRows.d.ts.map