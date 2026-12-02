import type { CounterContext } from "#api/bot/policy";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
import type { DecisionAnswer } from "#api/bot/decisions/DecisionAnswer";
type Params = {
    view: BotView;
    context: CounterContext;
    profile: BotProfile;
};
export declare function chooseCounterAction({ view, context, profile }: Params): DecisionAnswer;
export {};
//# sourceMappingURL=chooseCounterAction.d.ts.map