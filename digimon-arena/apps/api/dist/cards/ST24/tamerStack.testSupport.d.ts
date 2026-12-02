import { type CardInstance, type Permanent } from "@aegis/shared";
import { type EngineSetup } from "../../engine/testkit/harness.js";
/** Digivolution-card instance ids, bottom first. */
export declare function stackIds(permanent: Permanent): string[];
/**
 * Whether each seat's client receives the card's identity, decoded from the full snapshot that
 * seat's StateView sends. It looks anywhere in that seat's copy of the state, including the
 * public `securityView` projection, through which an opponent sees a face-up security card.
 */
export declare function identityVisibility(s: EngineSetup, card: CardInstance): {
    owner: boolean;
    opponent: boolean;
};
/**
 * Play ST24-12 Falcomon from seat 0's hand (seeding one when absent) and pay its [On Play]
 * cost of trashing the bottom face-down card from under a Tamer. Returns every card id any
 * decision of that play offered, and the card the cost trashed.
 */
export declare function trashBottomTamerCardWithFalcomon(s: EngineSetup): Promise<{
    offeredInstanceIds: string[];
    trashed: CardInstance | undefined;
}>;
//# sourceMappingURL=tamerStack.testSupport.d.ts.map