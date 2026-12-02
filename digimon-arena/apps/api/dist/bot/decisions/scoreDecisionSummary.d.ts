import type { Seat } from "@aegis/shared/schema/enums";
import type { DecisionEffectSummary } from "@aegis/shared/protocol/DecisionEffectSummary";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
type Params = {
    summary: DecisionEffectSummary;
    profile: BotProfile;
    view?: BotView;
    controllerSeat?: Seat;
};
export declare function scoreDecisionSummary({ summary, profile, view, controllerSeat }: Params): number;
export {};
//# sourceMappingURL=scoreDecisionSummary.d.ts.map