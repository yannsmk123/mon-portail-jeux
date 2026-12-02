import { effectiveExactNames } from "./effectiveNames.js";
import { hasDistinctRepresentatives } from "../effects/hasDistinctRepresentatives.js";
export function canAssignDistinctNames(definitions) {
    return hasDistinctRepresentatives(definitions.map((definition) => effectiveExactNames(definition).map((name) => name.toLowerCase())));
}
//# sourceMappingURL=canAssignDistinctNames.js.map