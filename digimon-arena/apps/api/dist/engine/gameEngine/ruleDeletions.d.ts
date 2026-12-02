import type { CardInstance, Seat } from "@aegis/shared";
import type { TriggerInfo } from "../effects/EffectContext.js";
/** One deletion a rule-check sweep performed, held until the whole pass can react to it. */
export interface PooledRuleDeletion {
    trigger: TriggerInfo;
    ascensionCandidates: {
        instanceId: string;
        seat: Seat;
    }[];
    /** Token cards vanish on deletion, so retain their sources until this window flushes. */
    transientCandidates: CardInstance[];
}
/**
 * Fuse a rule-check pass's pooled deletions into the ONE trigger the pass's single
 * [On Deletion] window runs on. The card sets are unioned because the window admits its
 * candidates by them; the scalars keep the first pooled value, since a pass produces one
 * cause (`byRule`) and the fields naming "the deleted permanent" describe a batch that is
 * now the whole pass. `deletedByDpZero` is already a per-batch "any of them" flag inside a
 * single sweep, and stays one across the pass; `deletedByDpZeroInstanceIds` carries the
 * per-card truth an effect needs.
 */
export declare function mergeRuleDeletions(pool: readonly PooledRuleDeletion[]): PooledRuleDeletion;
//# sourceMappingURL=ruleDeletions.d.ts.map