import type { EffectDurationRef, Filter } from "@aegis/shared";
import type { EffectContext } from "../../EffectContext.js";
/**
 * Overall processing that is continuous also affects targets added later (Comprehensive Rules
 * 15-11-2-2). Apply `grant` to each permanent that enters matching `filter` before the
 * duration ends, once per permanent; `alreadyGranted` holds the ids the resolution covered.
 */
export declare function subscribeLaterEntrants(ctx: EffectContext, options: {
    filter: Filter;
    duration: EffectDurationRef | undefined;
    label: string;
    printedClause?: string;
    alreadyGranted: Iterable<string>;
    grant: (permanentId: string) => void | Promise<void>;
}): void;
//# sourceMappingURL=laterEntrants.d.ts.map