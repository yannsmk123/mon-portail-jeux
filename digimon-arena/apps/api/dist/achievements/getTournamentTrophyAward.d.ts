import { TrophyAward } from "@aegis/shared/achievements/TrophyAward";
import type { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
type TournamentTrophyAward = (typeof TrophyAward)[keyof typeof TrophyAward];
export declare function getTournamentTrophyAward(placement: TournamentDiscordRole): TournamentTrophyAward | null;
export {};
//# sourceMappingURL=getTournamentTrophyAward.d.ts.map