import { AccountRole } from "#shared/account/AccountRole";
export function hasAccountCapability({ roles, capability }) {
    return Object.values(AccountRole).some((role) => role[capability] && roles.includes(role.value));
}
//# sourceMappingURL=hasAccountCapability.js.map