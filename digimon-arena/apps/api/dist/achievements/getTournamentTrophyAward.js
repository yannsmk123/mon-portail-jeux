import { TrophyAward } from "@aegis/shared/achievements/TrophyAward";
export function getTournamentTrophyAward(placement) {
    return (Object.values(TrophyAward).find((award) => "tournamentPlacement" in award && award.tournamentPlacement === placement) ?? null);
}
