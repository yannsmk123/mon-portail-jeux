import type { CardDefinition } from "#shared/cards/types";
type Params = {
    card: Pick<CardDefinition, "forms" | "attributes" | "types" | "effectText">;
    query: string;
};
export declare function isCardInQueriedFieldGroup({ card, query }: Params): boolean;
export {};
//# sourceMappingURL=isCardInQueriedFieldGroup.d.ts.map