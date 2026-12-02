// Effect IR: the declarative model produced by runtime effect records and
// consumed by the runtime interpreter (apps/api/src/engine/effects/interpreter.ts).
export { compiledEffects, getCompiledCard, appFusionCostFor, digivolutionRequirementsFor, tamerOntoDigivolveSpec, tamerOntoDigivolveLevel, ALTERNATE_DIGIVOLUTION_OVERRIDES, dnaDigivolutionRequirementsFor, DNA_DIGIVOLUTION_REQUIREMENT_OVERRIDES, baseGrantedDigivolveFor, BASE_GRANTED_DIGIVOLVE, digiXrosRequirementFor, DIGIXROS_REQUIREMENT_OVERRIDES, digiXrosTrashNameAllowanceFor, digiXrosAllowsTrashWithoutCostFor, digiXrosRequiresPreparationFor, DIGIXROS_TRASH_NAME_ALLOWANCES, assemblyRequirementFor, } from "./data.js";
export { assemblyMaterialLevels } from "./assemblyMaterialLevels.js";
export { canAssignDistinctColors, filterToDistinctColors } from "./differentColors.js";
export { digiXrosSlotMatches } from "./digiXrosSlotMatch.js";
export { KEYWORDS } from "./ir/keywords.js";
export { digivolutionRequirementHasSideEffect } from "./ir/requirements/digivolve.js";
export { CONTINUOUS_TRIGGERS, PRINTED_TIMING_LABELS, printedClauseForEffect, printedClauseForWatcher, printedClausesForTrigger, printedModalBullets, printedModalPreamble, rawHints, splitPrintedClauses, isInsidePrintedQuote, isPrintedTimingReference, canonicalTimingLabel, printedTimingLabelPattern, } from "./printedClauses.js";
//# sourceMappingURL=index.js.map