import type { AccountStore } from "#api/accounts/AccountStore";
import type { ReplayCapturer } from "#api/bugs/replayCapture";
import type { ReplayRecord } from "#api/replays/inputs/types";
import type { RankedAdminReport, RankedReportOverview } from "@aegis/shared/ranked/RankedContracts";
import { RankedReportStatus, type RankedReportRuling } from "@aegis/shared/ranked/RankedReportStatus";
type FileParams = {
    accountId: string;
    pairId: string;
    description: string;
    turn: number;
    now?: number;
};
type RuleParams = {
    reportId: string;
    adminAccountId: string;
    ruling: RankedReportRuling;
    now?: number;
};
type AttachReplayParams = {
    reportId: string;
    capturer: ReplayCapturer;
};
export declare class RankedReportStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    getOverview(accountId: string, now?: number): Promise<RankedReportOverview>;
    fileReport({ accountId, pairId, description, turn, now }: FileParams): Promise<string>;
    attachReplay({ reportId, capturer }: AttachReplayParams): Promise<boolean>;
    listPending(): Promise<RankedAdminReport[]>;
    getReplay(reportId: string): Promise<ReplayRecord | undefined>;
    ruleReport({ reportId, adminAccountId, ruling, now }: RuleParams): Promise<RankedReportStatus>;
}
export {};
//# sourceMappingURL=RankedReportStore.d.ts.map