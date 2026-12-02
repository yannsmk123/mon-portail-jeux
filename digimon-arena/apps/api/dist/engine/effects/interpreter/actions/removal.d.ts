import type { ActionScope } from "../dispatch.js";
import type { EffectContext } from "../../EffectContext.js";
import type { Action, CardInstance, Target } from "@aegis/shared";
/** The cards under the resolving Digimon that a "return from this Digimon's digivolution cards" may take. */
export declare function returnableDigivolutionCards(ctx: EffectContext, target: Target): CardInstance[];
export declare function runRemovalAction(ctx: EffectContext, action: Action, scope: ActionScope): Promise<boolean>;
//# sourceMappingURL=removal.d.ts.map