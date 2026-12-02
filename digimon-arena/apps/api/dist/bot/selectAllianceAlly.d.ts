import type { BotUnit, BotView } from "#api/bot/view";
interface SelectAllianceAllyParams {
    view: BotView;
    attackerId: string;
    eligibleAllyIds?: readonly string[];
}
export declare function selectAllianceAlly({ view, attackerId, eligibleAllyIds, }: SelectAllianceAllyParams): BotUnit | undefined;
export {};
//# sourceMappingURL=selectAllianceAlly.d.ts.map