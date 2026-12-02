import { PLAYER_IDENTITY_VIEW_TAG } from "@aegis/shared/schema/viewTags";
export function refreshIdentityVisibility({ view, state, seat }) {
    for (const player of state.players) {
        if (seat === undefined && player.hideIdentityFromSpectators && view.hasTag(player, PLAYER_IDENTITY_VIEW_TAG)) {
            view.remove(player, PLAYER_IDENTITY_VIEW_TAG);
        }
        if ((seat !== undefined || !player.hideIdentityFromSpectators) && !view.hasTag(player, PLAYER_IDENTITY_VIEW_TAG)) {
            view.add(player, PLAYER_IDENTITY_VIEW_TAG);
        }
    }
}
