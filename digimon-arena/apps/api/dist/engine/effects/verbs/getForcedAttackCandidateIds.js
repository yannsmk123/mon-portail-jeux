import { AttackTargetScope } from "@aegis/shared/effects/ir/actions/AttackTargetScope";
export function getForcedAttackCandidateIds({ scope, isPlayerLegal, playerCandidateId, legalDigimonIds, }) {
    const playerIds = scope !== AttackTargetScope.DIGIMON.value && isPlayerLegal ? [playerCandidateId] : [];
    const digimonIds = scope === AttackTargetScope.PLAYER.value ? [] : legalDigimonIds;
    return [...playerIds, ...digimonIds];
}
