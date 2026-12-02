import { type BoardSpec, type EngineSetup } from "../../engine/testkit/harness.js";
/**
 * How seat 0 applies "until your opponent's turn ends, 1 of their Digimon can't activate
 * [When Digivolving] effects": BT23-028 Coordemon's [When Linking] onto an Appmon, or
 * BT23-029 Antylamon's [All Turns] reacting to its own play.
 */
export type WhenDigivolvingLockSource = "coordemonLink" | "antylamonPlay";
type LockedSetup = EngineSetup & {
    preferSubject(): void;
};
/**
 * Apply the lock from `source` to seat 1's `subject` when `lockSubject` is true, otherwise to
 * its `decoy`, which leaves `subject` as the unlocked control. Hands the turn to seat 1
 * afterwards; the lock lasts until their turn ends.
 */
export declare function lockOpponentWhenDigivolving(board: BoardSpec, source: WhenDigivolvingLockSource, lockSubject: boolean): Promise<LockedSetup>;
/** Seat 1 digivolves the lock target into BT20-031 Liamon, whose [When Digivolving] gives -3000 DP. */
export declare function digivolveIntoLiamon(source: WhenDigivolvingLockSource, lockSubject: boolean): Promise<{
    dpLost: number;
}>;
/** A locked EX12-037 Omnimon attacks; its [When Digivolving] [When Attacking] deletes 1 of seat 0's Digimon. */
export declare function attackWithLockedOmnimon(source: WhenDigivolvingLockSource): Promise<{
    digimonBefore: number;
    digimonAfter: number;
}>;
/**
 * Seat 1 uses BT10-110 Seiken Meppa to unsuspend its BT10-112 Jesmon GX and activate one of its
 * [When Digivolving] effects, which places a Royal Knight card from hand under it.
 */
export declare function activateWhenDigivolvingThroughSeikenMeppa(source: WhenDigivolvingLockSource, lockSubject: boolean): Promise<{
    placedUnder: boolean;
    unsuspended: boolean;
}>;
/**
 * Seat 1 digivolves the lock target into BT24-081 Titamon + SkullBaluchimon, whose
 * [When Digivolving] deletes seat 0's lowest-level Digimon "by trashing 1 card in your hand".
 */
export declare function digivolveIntoTitamonWithHandCost(source: WhenDigivolvingLockSource, lockSubject: boolean): Promise<{
    handCostPaid: boolean;
    lowestDeleted: boolean;
}>;
/**
 * Seat 1 digivolves the lock target into EX12-037 Omnimon, whose [When Digivolving]
 * [When Attacking] [Once Per Turn] deletes 1 of seat 0's Digimon, then attacks with it.
 */
export declare function digivolveIntoOmnimonThenAttack(source: WhenDigivolvingLockSource, lockSubject: boolean): Promise<{
    deletedWhenDigivolving: number;
    deletedWhenAttacking: number;
}>;
export {};
//# sourceMappingURL=whenDigivolvingLock.testSupport.d.ts.map