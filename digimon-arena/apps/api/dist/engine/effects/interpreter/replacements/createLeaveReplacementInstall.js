import { createInsteadReplacementInstall } from "#api/engine/effects/interpreter/replacements/createInsteadReplacementInstall";
import { createPreventReplacementInstall } from "#api/engine/effects/interpreter/replacements/createPreventReplacementInstall";
export function createLeaveReplacementInstall(params) {
    return params.mode === "prevent" ? createPreventReplacementInstall(params) : createInsteadReplacementInstall(params);
}
