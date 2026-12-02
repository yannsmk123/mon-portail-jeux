import type { TournamentDiscordContext } from "#api/tournaments/discord/TournamentDiscordContext";
export type TournamentDiscordPostRow = {
    id: string;
    name: string;
    description: string | null;
    format: string | null;
    status: string;
    starts_at: string | number;
    max_players: number;
    best_of: number | null;
    announcement_message_id: string | null;
    thread_id: string | null;
    channel_id: string | null;
};
export declare function processTournamentDiscordPost(context: TournamentDiscordContext, tournament: TournamentDiscordPostRow): Promise<number>;
//# sourceMappingURL=processTournamentDiscordPost.d.ts.map