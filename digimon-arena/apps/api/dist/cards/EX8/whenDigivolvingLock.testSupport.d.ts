import { type EngineSetup, type SeatSpec } from "../../engine/testkit/harness.js";
import "./index.js";
/**
 * Seat 0's card that stops seat 1's Digimon from activating [When Digivolving] effects:
 * EX8-023 PolarBearmon locks one source-less Digimon through its [On Play]; EX8-035
 * MarineAngemon locks every opposing Digimon while seat 0 has 1 or more memory.
 */
export type WhenDigivolvingLock = "EX8-023" | "EX8-035";
/**
 * Lay the board with seat 0's lock card, apply the lock to seat 1's `locked` permanent, and
 * hand the turn to seat 1 with `seatOneMemory` available (seat 0 then holds its negation).
 */
export declare function lockedBoard(lock: WhenDigivolvingLock, seatZero: SeatSpec, seatOne: SeatSpec, seatOneMemory: number, lockedAlias?: string): Promise<EngineSetup>;
/** Seat 1 digivolves `alias` into the hand card `evolverAlias` through its alternate route. */
export declare function seatOneDigivolves(s: EngineSetup, alias: string, evolverAlias: string, cardId: string): Promise<void>;
export declare function effectTriggeredFor(s: EngineSetup, cardId: string): boolean;
/** Seat 1 digivolves EX8-023 into EX8-028 Skadimon, whose [When Digivolving] would play EX8-019 from hand. */
export declare function skadimonOverLockedBase(lock: WhenDigivolvingLock, seatOneMemory: number): Promise<EngineSetup>;
/** Seat 1 plays EX8-047, so the locked EX8-074's [All Turns] tries to activate its own [When Digivolving] deletion. */
export declare function medievalGallantmonReactivation(lock: WhenDigivolvingLock, seatOneMemory: number): Promise<EngineSetup>;
/** Seat 1 digivolves EX8-008 into EX8-059, whose [When Digivolving] asks to trash a hand card as its "by" cost. */
export declare function devimonOverLockedBase(lock: WhenDigivolvingLock, seatOneMemory: number): Promise<EngineSetup>;
//# sourceMappingURL=whenDigivolvingLock.testSupport.d.ts.map