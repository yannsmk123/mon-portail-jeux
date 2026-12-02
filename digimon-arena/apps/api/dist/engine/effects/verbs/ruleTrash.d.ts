import { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { PrimitivesContext } from "#api/engine/effects/verbs/context";
export declare function createRuleTrashVerbs(pc: PrimitivesContext): {
    trashPermanentByRule: (permanentIds: string[]) => Promise<CardInstance[]>;
};
//# sourceMappingURL=ruleTrash.d.ts.map