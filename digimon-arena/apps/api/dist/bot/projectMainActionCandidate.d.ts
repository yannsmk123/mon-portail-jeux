import type { Candidate } from "#api/bot/candidates";
import type { TrainingAction } from "#api/bot/training/actions";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView;
    action: TrainingAction;
};
export declare function projectMainActionCandidate({ view, action }: Params): Candidate | undefined;
export {};
//# sourceMappingURL=projectMainActionCandidate.d.ts.map