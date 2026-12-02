import { AttackTargetScope } from "@aegis/shared/effects/ir/actions/AttackTargetScope";
type GetForcedAttackCandidateIdsParams = {
    scope: AttackTargetScope;
    isPlayerLegal: boolean;
    playerCandidateId: string;
    legalDigimonIds: readonly string[];
};
export declare function getForcedAttackCandidateIds({ scope, isPlayerLegal, playerCandidateId, legalDigimonIds, }: GetForcedAttackCandidateIdsParams): string[];
export {};
//# sourceMappingURL=getForcedAttackCandidateIds.d.ts.map