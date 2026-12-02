export function formatDiscordPlayer(player) {
    if (player.discordUserId) {
        return `<@${player.discordUserId}>`;
    }
    return `**${player.name.replace(/[\\*_~`|>@#:<]/g, (character) => `\\${character}`)}**`;
}
