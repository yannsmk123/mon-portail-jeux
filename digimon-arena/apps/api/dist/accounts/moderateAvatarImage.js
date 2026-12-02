import { avatarModeratorFromEnvironment } from "#api/accounts/avatarModeratorFromEnvironment";
let moderator;
export function moderateAvatarImage(image) {
    moderator ??= avatarModeratorFromEnvironment();
    return moderator(image);
}
