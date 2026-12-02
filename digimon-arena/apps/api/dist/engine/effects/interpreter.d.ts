import "./interpreter/actions/runAction.js";
import "./interpreter/effect.js";
export { linkCostOf } from "./interpreter/actions/link.js";
export { hasRegisteredCompiledCard, digiXrosOnlyNameAliasesFor, runtimeCompiledCard, universalNameAliasesFor, } from "./interpreter/compiledCards.js";
export { evaluateCondition } from "./interpreter/conditions.js";
export { payCost } from "./interpreter/costs.js";
export { UnsupportedEffectError } from "./interpreter/errors.js";
export { grantForcesAttackAtStartOfMainPhase, grantedTokenEffectsForTiming } from "./interpreter/grantedEffects.js";
export { definitionMatches, matchNameOrTrait } from "./interpreter/matching/definition.js";
export { permanentMatchesFilter } from "./interpreter/matching/permanent.js";
export { allowsDigiXrosMaterialsFromTrash, allowsExtraDigiXrosMaterials, hasBlastDigivolveKeyword, hasBlastDnaDigivolveKeyword, } from "./interpreter/registration/keywords.js";
export { irCardModule, registerIrCard } from "./interpreter/registration/module.js";
export { applyWouldBePlayedSelfReducer, canPayWouldBePlayedSelfReducer, applyWouldDigivolveSelfReducer, potentialWouldBePlayedSelfReduction, potentialWouldDigivolveSelfReduction, registerWouldBePlayedSelfReducer, wouldBePlayedRuleTrashCandidates, wouldBePlayedSelfReducersFor, wouldDigivolveSelfReducersFor, } from "./interpreter/registration/reducers.js";
export { candidateLooseInstances } from "./interpreter/targeting/loose.js";
export { candidatePermanents } from "./interpreter/targeting/permanents.js";
export { resolveSelfWhenTrashedFromDeck } from "./interpreter/trashedFromDeck.js";
//# sourceMappingURL=interpreter.d.ts.map