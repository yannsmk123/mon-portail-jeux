import type { DecisionRequest } from "@aegis/shared/protocol/events";
import type { SelectionCard } from "#api/bot/training/decisions";
interface Params {
    options: NonNullable<DecisionRequest["options"]>;
    cards: ReadonlyMap<string, SelectionCard>;
    selected: readonly string[];
}
export declare function isTrainingMaterialSelectionComplete({ options, cards, selected }: Params): boolean;
export {};
//# sourceMappingURL=isTrainingMaterialSelectionComplete.d.ts.map