import { type BaseGrantedDigivolve, type CardDefinition, type DigivolutionRequirement, type CardColor, type CardInstance, type ZoneRef, type GameState, type Permanent, type Seat } from "@aegis/shared";
import type { DecisionManager } from "../decisions/index.js";
import type { GameStateAccess } from "../state/access.js";
import type { ContinuousEffectLedger } from "../effects/continuous.js";
import type { CardSource } from "../effects/CardSource.js";
import type { DecisionApi, EffectContext, Primitives, TriggerInfo } from "../effects/EffectContext.js";
import type { UseTracker } from "../effects/kernel.js";
import type { PooledRuleDeletion } from "./ruleDeletions.js";
import type { PlayMode } from "../actions/index.js";
/** What the digivolution support paths read, ask and mutate. */
export interface DigivolveSupportDeps {
    readonly state: GameState;
    readonly access: GameStateAccess;
    readonly continuous: ContinuousEffectLedger;
    readonly tracker: UseTracker;
    readonly decisions: DecisionManager;
    readonly decisionApi: DecisionApi;
    readonly primitives: Primitives;
    /** Attack-time Arts Digivolve offers this seat already declined, per instance. */
    readonly declinedAttackArts: Set<string>;
    readonly cardSourceOf: (instance: CardInstance) => CardSource;
    readonly buildEffectContext: (source: CardSource, trigger: TriggerInfo) => EffectContext;
    readonly effectiveColorsOf: (permanent: Permanent) => CardColor[];
    readonly collectRuleProcessMovements: () => Promise<PooledRuleDeletion[]>;
    readonly flushRuleTriggerPool: (pool: readonly PooledRuleDeletion[]) => Promise<void>;
    readonly recomputeContinuousEffects: () => Promise<void>;
}
/**
 * The digivolution paths that are not the digivolve verb itself: placement costs, Burst
 * Digivolve's tamer candidates, base-granted routes, ＜Digisorption＞ payment, the printed
 * colour requirement and Arts Digivolve. The verb and its validation stay in actions/.
 */
export declare class DigivolveSupport {
    private readonly deps;
    constructor(deps: DigivolveSupportDeps);
    /** The loose cards that can pay an alternate requirement's `placementCost` (BT7-112). */
    placementCostCards(seat: Seat, requirement: DigivolutionRequirement): CardInstance[];
    /**
     * The controller's battle-area Tamer permanents matching a Burst Digivolve requirement's
     * `burstDigivolve.returnTamerNamesExact` (§8-3-3-2).
     */
    burstDigivolveTamerCandidates(seat: Seat, requirement: DigivolutionRequirement): Permanent[];
    /**
     * Pay Burst Digivolve's Tamer-return cost (§8-3-3-2) for digivolving into `into`. The
     * controller picks which qualifying Tamer goes back to hand when more than one qualifies
     * (feedback #19); the pick matters because the Tamer's digivolution cards are trashed and its
     * suspended state is lost. Payment is mandatory once the path is declared, so an empty
     * response (decision timeout) falls back to the first candidate.
     */
    payBurstDigivolveTamer(seat: Seat, requirement: DigivolutionRequirement, into: CardInstance): Promise<boolean>;
    /**
     * The cost of a base-granted digivolve path (ST7-03/BT6-060) for digivolving `evolving` onto
     * `base`, or undefined when none applies. The grant lives as a static on the base permanent's
     * `IsExistOnBattleArea`; its own-turn/all-turn gate also applies during Counter) and matches when the
     * evolving card satisfies the grant's target predicate AND the activation condition holds.
     */
    matchBaseGrantedDigivolve(seat: Seat, base: Permanent, evolving: CardDefinition, sourceZone?: ZoneRef): {
        cost: number;
    } | undefined;
    /** Evaluate a base-granted path's activation condition against live state. */
    baseGrantConditionHolds(seat: Seat, condition: NonNullable<BaseGrantedDigivolve["condition"]>): boolean;
    /**
     * An UNUSED printed or conferred ＜Digisorption＞ redirect ability on `seat`'s battle area this turn, or
     * undefined. The redirect's [Your Turn][Once Per Turn] gate requires the
     * redirector to be a battle-area Digimon on its controller's turn and within its per-turn limit.
     * KB Q4703: a card cannot redirect its OWN digivolve-into suspend, so the redirector must be a
     * SEPARATE permanent already in play (the card being digivolved into is still in hand here).
     */
    digisorptionRedirector(seat: Seat, excludeInstanceId?: string): {
        sourceInstanceId: string;
        effectKey: string;
    } | undefined;
    /**
     * The permanents that may be suspended to pay a ＜Digisorption＞ cost for `seat`: the controller's
     * own unsuspended battle-area Digimon, plus — when an eligible redirector is in play — the
     * opponent's unsuspended battle-area Digimon (documented behavior `CanTapWhenAbsorbEvolution` + the BT3-056
     * redirect's `PermanentCondition`).
     */
    digisorptionSuspendCandidates(seat: Seat, excludeRedirectorInstanceId?: string): Permanent[];
    /**
     * Interactively pay a ＜Digisorption＞ suspend for digivolving into `into` (Comprehensive Rules
     * §16-10): prompt the controller; on accept, suspend 1 chosen eligible Digimon (their own, or —
     * via the BT3-056 redirect — an opponent's, consuming the redirect's once-per-turn use), firing
     * the suspend's `whenSuspended` window. Returns the cost reduction obtained (the ＜Digisorption＞
     * amount when paid, else 0).
     */
    payDigisorption(seat: Seat, into: CardInstance, evolvingPermanent: Permanent): Promise<number>;
    resolveArtsDigivolve(seat: Seat, instance: CardInstance, definition: CardDefinition, duringAttack?: boolean): Promise<boolean>;
    private meetsArtsDigivolutionRequirement;
    performArtsDigivolve(seat: Seat, instance: CardInstance, definition: CardDefinition): Promise<boolean>;
    /**
     * The printed-color-requirement predicate behind the play-card color gate (§4-21-2: "To
     * meet color requirements, you must have a Digimon or Tamer on your field that's the same
     * color as the Option card you want to use.").
     *
     * The requirement is `optionColorRequirements` where a card carries it — the 6 DUAL cards
     * where the Option side's colors differ from `colors` (the card's own, Digimon-side,
     * printed colors) — and otherwise `definition.colors` itself, but ONLY when this play
     * resolves as an Option (`mode === "option"`): §4-21-1 scopes color requirements to
     * "using an Option card", so a DUAL card played on its Digimon/Tamer side, or any
     * Digimon/Tamer/DigiEgg play, is never gated by this fallback. §4-21-3: a multicolor
     * requirement needs EVERY listed color represented, not just one — `every`, not `some`.
     * §4-21-4: a multicolor Digimon/Tamer can satisfy more than one required color at once,
     * handled by unioning `effectiveColorsOf` below rather than requiring distinct sources.
     * §4-21-5 ("...don't have to be met when activating its effects without using it") holds
     * by construction: this predicate is reachable only from `validatePlayCard`'s "use" path,
     * never from effect activation.
     *
     * The requirement is met when EVERY required color is among the seat's available colors —
     * the union of the colors of the top cards of that seat's battle-area permanents and its
     * breeding slot (a real, already present data source; no new continuous/static color
     * derivation, which is Phase 4). Used also to give WaiveColorRequirement an observable
     * consumer; the waiver short-circuit is applied by the caller before this runs.
     */
    printedColorRequirementMet(seat: Seat, definition: CardDefinition, mode: PlayMode, alsoColors?: readonly CardColor[]): boolean;
}
//# sourceMappingURL=digivolveSupport.d.ts.map