import { EffectTiming, type Permanent, type Seat, type ServerEvent } from "@aegis/shared";
import { type CardSpec, type EngineSetup } from "../../engine/testkit/harness.js";
/** Every card or permanent id offered by the decisions raised since `fromDecision`. */
export declare function offeredIds(s: EngineSetup, fromDecision?: number): Set<string>;
export declare function wasOffered(s: EngineSetup, permanent: Permanent, fromDecision?: number): boolean;
export declare function attackPlayer(s: EngineSetup, seat: Seat, attackerAlias: string): Promise<void>;
export declare function attackPermanent(s: EngineSetup, seat: Seat, attackerAlias: string, targetAlias: string): Promise<void>;
export declare function eventIndex(s: EngineSetup, matches: (event: ServerEvent) => boolean): number;
export declare function isDeletionOf(permanentId: string): (event: ServerEvent) => boolean;
export declare function isMemoryGain(event: ServerEvent): boolean;
export declare function publicSecurity(s: EngineSetup, seat: Seat): {
    faceUp: boolean;
    cardId: string;
}[];
/**
 * Seat 0 holds `sourceCardId` on the battle area next to its own `ally`, seat 1 holds an
 * unsuspended `opponent`. Fires the source's `timing` with the suspension target biased
 * toward `pick`, and returns the setup plus whether each side was offered.
 */
export declare function suspendOneDigimonFrom(sourceCardId: string, timing: EffectTiming, pick: "ally" | "opponent", under?: CardSpec[]): Promise<{
    s: EngineSetup;
    offeredAlly: boolean;
    offeredOpponent: boolean;
}>;
/**
 * Seat 0's `attacker` checks seat 1's top security card, which is face up. Returns the
 * setup after the attack; seat 1's security holds `checked` on top of one face-down card.
 */
export declare function checkFaceUpSecurity(checked: string, attackerDp?: number): Promise<EngineSetup>;
/**
 * Seat 0's security holds `faceUpCards` face up among face-down cards; BT5-037 Gladimon's
 * [On Play] then shuffles that stack. Returns the setup after the shuffle.
 */
export declare function shuffleSecurityHolding(faceUpCards: string[]): Promise<EngineSetup>;
/** Every security card is face down, both in state and in the public view. */
export declare function allSecurityFaceDown(s: EngineSetup, seat: Seat): boolean;
/**
 * Seat 1's face-up `checkedCardId` is checked by an ordinary attack: it is revealed to both
 * players beforehand and then resolves exactly as a face-down security card would.
 */
export declare function expectFaceUpCardCheckedNormally(checkedCardId: string): Promise<EngineSetup>;
/** Seat 0's BT15-086 Marvin Jackson uses its [Main] <Mind Link> on its only eligible host. */
export declare function mindLinkMarvin(s: EngineSetup, marvinAlias: string, hostAlias: string): Promise<void>;
/**
 * Answer the next `chooseTargets` decisions in order, each with the permanents the aliases
 * name, and return the candidate ids each decision offered.
 */
export declare function chooseTargetsInOrder(s: EngineSetup, seat: Seat, choices: string[][]): Promise<string[][]>;
/**
 * Seat 0 holds `hostCardId` (with `under`) beside EX11-070 Unchained, whose [End of Your Turn]
 * effect <Mind Link>s onto the host. Runs seat 0's turn into seat 1's Main phase; call
 * `finish` to end the game loop.
 */
export declare function mindLinkUnchainedAtTurnEnd(hostCardId: string, seats?: {
    hand?: CardSpec[];
    opponentBattleArea?: {
        card: string;
        as: string;
    }[];
}): Promise<{
    s: EngineSetup;
    finish(): Promise<void>;
}>;
//# sourceMappingURL=qaRulings.testSupport.d.ts.map