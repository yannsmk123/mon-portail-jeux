import type { AttackRedirection } from "@aegis/shared/schema/AttackRedirection";
import { Phase, type CardDefinition, type GameState, type Seat } from "@aegis/shared";
export interface BotUnit {
    attackRedirectTargets?: Readonly<Record<string, AttackRedirection>>;
    permanentId: string;
    /**
     * The top card's instance id. Decision candidates are permanent ids when an effect targets
     * the board and instance ids when it selects cards, and the request does not say which, so
     * a policy ranking candidates has to be able to recognise a unit under either name.
     */
    topCardInstanceId?: string;
    cardId?: string;
    definition?: CardDefinition;
    dp: number;
    level: number;
    suspended: boolean;
    inBreeding: boolean;
    cannotDigivolve: boolean;
    cannotSuspend?: boolean;
    keywords: readonly string[];
    /** Engine-projected check count, including Security Attack grants. */
    securityAttack?: number;
    /** Engine-projected: may this Digimon attack the opponent right now? */
    canAttackPlayer: boolean;
    /** Engine-projected: opposing permanents this Digimon may legally attack right now. */
    attackablePermanentIds: readonly string[];
    activatableEffects: readonly ActivatableEffect[];
}
export interface ActivatableEffect {
    instanceId: string;
    effectKey: string;
    description: string;
}
export interface BotHandCard {
    instanceId: string;
    cardId: string;
    definition?: CardDefinition;
    activatableEffects: readonly ActivatableEffect[];
    digivolveCosts?: Readonly<Record<string, number>>;
}
export interface BotView {
    seat: Seat;
    opponentSeat: Seat;
    phase: Phase;
    turnSeat: Seat;
    gameOver: boolean;
    /** Signed toward the turn player; positive means the turn player has that much to spend. */
    memory: number;
    /** How much the bot may still spend before the gauge hits the opponent's extreme. */
    maxAffordable: number;
    /** Memory the bot can spend without handing any to the opponent. */
    freeMemory: number;
    hand: readonly BotHandCard[];
    board: readonly BotUnit[];
    breeding?: BotUnit;
    opponentBoard: readonly BotUnit[];
    securityCount: number;
    opponentSecurityCount: number;
    deckCount: number;
    eggDeckCount: number;
    trashCount: number;
    opponentTrashCardIds?: readonly string[];
    /** Own Digimon that could still declare an attack this turn. */
    readyAttackers: readonly BotUnit[];
    /** Opposing colors present on the board — used for Option color requirements. */
    ownFieldColors: ReadonlySet<string>;
}
/**
 * Build the snapshot for `seat`. Returns undefined when the seat has no PlayerState
 * yet (the room seats the bot before setup runs), so callers can simply skip acting.
 */
export declare function buildBotView(state: GameState, seat: Seat): BotView | undefined;
/** Cards that are Digimon (and therefore attack, digivolve, and hold the board). */
export declare function isDigimonCard(definition: CardDefinition | undefined): boolean;
export declare function isTamerCard(definition: CardDefinition | undefined): boolean;
export declare function isOptionCard(definition: CardDefinition | undefined): boolean;
export declare function isDigiEggCard(definition: CardDefinition | undefined): boolean;
//# sourceMappingURL=view.d.ts.map