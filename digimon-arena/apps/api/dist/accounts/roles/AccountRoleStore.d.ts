import type { AccountRole } from "@aegis/shared/account/AccountRole";
import { type RoleHolder } from "@aegis/shared/account/RoleHolder";
import type { AccountStore } from "#api/accounts/AccountStore";
type SetRolesParams = {
    accountId: string;
    roles: readonly AccountRole[];
};
export declare class AccountRoleStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    findRoleHolders(query: string): Promise<RoleHolder[]>;
    setRoles({ accountId, roles }: SetRolesParams): Promise<RoleHolder | undefined>;
}
export {};
//# sourceMappingURL=AccountRoleStore.d.ts.map