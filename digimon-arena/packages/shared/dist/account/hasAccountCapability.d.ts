import { AccountRole, type AccountRoleCapability } from "#shared/account/AccountRole";
type HasAccountCapabilityParams = {
    roles: readonly AccountRole[];
    capability: AccountRoleCapability;
};
export declare function hasAccountCapability({ roles, capability }: HasAccountCapabilityParams): boolean;
export {};
//# sourceMappingURL=hasAccountCapability.d.ts.map