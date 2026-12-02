import type { Action } from "@aegis/shared";
import type { EffectContext } from "../../EffectContext.js";
type SecuritySearch = Extract<Action, {
    kind: "Search";
}>;
type SecurityDigivolve = Extract<Action, {
    kind: "Digivolve";
}>;
/** A cost-free self evolution can ask the private search and its optional pick together. */
export declare function isSecuritySearchDigivolvePair(search: Action, next: Action | undefined): boolean;
export declare function runSecuritySearchDigivolve(ctx: EffectContext, search: SecuritySearch, digivolve: SecurityDigivolve): Promise<boolean>;
export {};
//# sourceMappingURL=securitySearchDigivolve.d.ts.map