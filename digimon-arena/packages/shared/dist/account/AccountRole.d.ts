export declare const AccountRole: {
    readonly ADMIN: {
        readonly name: "ADMIN";
        readonly value: "admin";
        readonly labelKey: "account.roles.admin";
        readonly canAdminister: true;
        readonly canOrganizeOfficialTournaments: true;
        readonly canJudge: true;
    };
    readonly JUDGE: {
        readonly name: "JUDGE";
        readonly value: "judge";
        readonly labelKey: "account.roles.judge";
        readonly canAdminister: false;
        readonly canOrganizeOfficialTournaments: false;
        readonly canJudge: true;
    };
    readonly ORGANIZER: {
        readonly name: "ORGANIZER";
        readonly value: "organizer";
        readonly labelKey: "account.roles.organizer";
        readonly canAdminister: false;
        readonly canOrganizeOfficialTournaments: true;
        readonly canJudge: false;
    };
};
export type AccountRole = (typeof AccountRole)[keyof typeof AccountRole]["value"];
export type AccountRoleCapability = "canAdminister" | "canOrganizeOfficialTournaments" | "canJudge";
//# sourceMappingURL=AccountRole.d.ts.map