import { INITIALS_AVATAR, isDigimonWorldAvatarId } from "@aegis/shared/account/avatars";
export function getFriendFromRow(row) {
    return {
        accountId: row.id,
        displayName: row.display_name,
        avatarUrl: row.avatar_id === INITIALS_AVATAR ? null : row.avatar_url,
        avatarId: isDigimonWorldAvatarId(row.avatar_id) ? row.avatar_id : null,
        since: Number(row.created_at),
    };
}
