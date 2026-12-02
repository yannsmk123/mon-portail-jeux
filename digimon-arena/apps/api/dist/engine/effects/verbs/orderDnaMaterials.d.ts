import type { PrimitivesContext } from "#api/engine/effects/verbs/context";
type OrderDnaMaterialsParams = {
    pc: PrimitivesContext;
    materialPermanentIds: string[];
    resultInstanceId: string;
};
export declare function orderDnaMaterials({ pc, materialPermanentIds, resultInstanceId, }: OrderDnaMaterialsParams): string[] | undefined;
export {};
//# sourceMappingURL=orderDnaMaterials.d.ts.map