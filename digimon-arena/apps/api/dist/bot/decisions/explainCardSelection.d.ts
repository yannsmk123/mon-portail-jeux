import type { DecisionRequest } from "@aegis/shared/protocol/events";
import { DecisionBasis } from "#api/bot/decisions/DecisionBasis";
import type { BotProfile } from "#api/bot/profiles";
import type { BotView } from "#api/bot/view";
type Params = {
    view: BotView | undefined;
    request: DecisionRequest;
    profile: BotProfile;
    preferBeneficialSelections: boolean;
};
export type CardSelection = {
    instanceIds: string[];
    basis: DecisionBasis;
};
export declare function explainCardSelection(params: Params): CardSelection;
export {};
//# sourceMappingURL=explainCardSelection.d.ts.map