import type { PlaytestMember, PlaytestMembership, PlaytestStudy } from "@aegis/shared";
import type { AccountStore } from "../accounts/AccountStore.js";
export type NewStudy = {
    title: string;
    blurb: string;
    link: string;
    opensAt: number;
    closesAt: number;
    createdBy: string;
};
export declare class PlaytestStore {
    private readonly accounts;
    constructor(accounts: AccountStore);
    membership(accountId: string): Promise<PlaytestMembership>;
    setMembership(accountId: string, member: boolean, at?: number): Promise<PlaytestMembership>;
    members(): Promise<PlaytestMember[]>;
    studies(now?: number): Promise<{
        open: PlaytestStudy[];
        past: PlaytestStudy[];
    }>;
    createStudy(input: NewStudy, at?: number): Promise<{
        study: PlaytestStudy;
        notified: number;
    }>;
    private invite;
}
//# sourceMappingURL=PlaytestStore.d.ts.map