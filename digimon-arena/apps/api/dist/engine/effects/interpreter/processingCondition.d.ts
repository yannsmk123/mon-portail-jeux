import type { Action } from "@aegis/shared";
/**
 * §15-7-5: an optional `by [cost], [effect]` processing condition may pay its
 * condition even when the following effect currently has no legal target.
 * Generated IR preserves the printed `By ...` prefix on the cost, which is the
 * authoritative distinction from transactional "you may X; if you did" costs.
 * The explicit flag remains the compatibility escape hatch for handwritten IR
 * that cannot carry the printed wording.
 */
export declare function allowsOptionalProcessingCostWithoutTarget(action: Action): boolean;
//# sourceMappingURL=processingCondition.d.ts.map