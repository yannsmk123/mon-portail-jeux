import { SpectatorAccess } from "#shared/account/SpectatorAccess";
export function isSpectatorAccess(value) {
    return typeof value === "string" && Object.values(SpectatorAccess).some((entry) => entry.value === value);
}
//# sourceMappingURL=isSpectatorAccess.js.map