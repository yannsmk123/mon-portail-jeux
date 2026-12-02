import { AccountRole } from "#shared/account/AccountRole";
export function isAccountRole(value) {
    return typeof value === "string" && Object.values(AccountRole).some((role) => role.value === value);
}
//# sourceMappingURL=isAccountRole.js.map