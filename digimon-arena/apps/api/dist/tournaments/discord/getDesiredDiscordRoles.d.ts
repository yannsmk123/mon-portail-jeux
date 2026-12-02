import { TournamentDiscordRole } from "#api/tournaments/discord/TournamentDiscordRole";
import type { TournamentDiscordConfig } from "#api/tournaments/discord/TournamentDiscordConfig";
type Params = {
    roles: TournamentDiscordConfig["roles"];
    isActiveParticipant: boolean;
    placements: readonly TournamentDiscordRole[];
};
export declare function getDesiredDiscordRoles({ roles, isActiveParticipant, placements }: Params): TournamentDiscordRole[];
export {};
//# sourceMappingURL=getDesiredDiscordRoles.d.ts.map