import type { AccountStore } from "#api/accounts/AccountStore";
import type { Seat } from "@aegis/shared/schema/enums";
type RecordParams = {
    seat: Seat;
    accountId: string | undefined;
    text: string;
};
type Reporter = {
    seat: Seat;
    accountId: string;
};
type ReportParams = Reporter & {
    roomId: string;
    matchId: string;
};
export declare class MatchChatReports {
    private readonly accounts;
    private readonly now;
    private readonly messagesBySeat;
    private readonly reportByAccount;
    constructor(accounts: () => AccountStore, now?: () => number);
    record({ seat, accountId, text }: RecordParams): void;
    canReport(reporter: Reporter): boolean;
    report({ seat, accountId, roomId, matchId }: ReportParams): Promise<boolean>;
    clear(): void;
    private findEvidence;
}
export {};
//# sourceMappingURL=MatchChatReports.d.ts.map