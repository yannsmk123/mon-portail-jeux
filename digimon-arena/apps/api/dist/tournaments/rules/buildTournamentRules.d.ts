import type { TournamentRules, TournamentStructure } from "@aegis/shared/tournaments/index";
import type { TournamentTiebreaker } from "@aegis/shared/tournaments/TournamentTiebreaker";
import type { TournamentPoints } from "@aegis/shared/tournaments/TournamentPoints";
type Params = {
    bestOf: 1 | 3;
    structure?: TournamentStructure;
    tiebreakers?: readonly TournamentTiebreaker[] | null;
    points?: TournamentPoints | null;
    rounds?: number | null;
    topCutSize?: number | null;
};
export declare function buildTournamentRules({ bestOf, structure, tiebreakers, points, rounds, topCutSize, }: Params): TournamentRules;
export {};
//# sourceMappingURL=buildTournamentRules.d.ts.map