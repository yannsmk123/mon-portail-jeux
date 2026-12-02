import type { Seat } from "@aegis/shared";
import { type EngineSetup, type SeatSpec, type SetupEngineOptions } from "../../engine/testkit/harness.js";
import "../index.js";
export declare const STARTING_MEMORY = 10;
/**
 * Seat 0 holds an established `trainingId` Option (alias `training`) in its battle area next
 * to `own`, with STARTING_MEMORY memory on its own turn, so its ＜Delay＞ can be activated.
 */
export declare function setupTraining(trainingId: string, own: SeatSpec, opponent?: SeatSpec, options?: SetupEngineOptions): Promise<EngineSetup>;
/** Activate the Training's ＜Delay＞ and wait until its resolution is done. */
export declare function activateDelay(s: EngineSetup): Promise<void>;
export declare function memorySpent(s: EngineSetup): number;
export declare function inZone(s: EngineSetup, seat: Seat, zone: "hand" | "trash" | "deck", alias: string): boolean;
export declare function onField(s: EngineSetup, seat: Seat, alias: string): boolean;
/** Every id any decision offered since the setup began. */
export declare function everOffered(s: EngineSetup): Set<string>;
/**
 * The Training's ＜Delay＞ digivolves `host` into `target` in hand through `target`'s own
 * alternate digivolution condition; returns the setup after the digivolution.
 */
export declare function delayDigivolvesThroughAlternateCondition(trainingId: string, own: SeatSpec, opponent: SeatSpec, expectedCost: number, targetCardId: string): Promise<EngineSetup>;
/**
 * A LIBERATOR [Hand] [Main] card (`target`) whose own route places `material` from trash under
 * `host` and ignores requirements. The Training's ＜Delay＞ cannot run it at the same time, so
 * a host that fails `target`'s ordinary requirements stays put and the material stays in trash.
 */
export declare function expectDelayCannotUseHandMainRoute(trainingId: string, cards: {
    host: string;
    tamer: string;
    material: string;
    target: string;
}): Promise<void>;
/** The ＜Delay＞ digivolves Digimon only: a Tamer is never offered as the digivolving permanent. */
export declare function expectDelayIgnoresTamers(trainingId: string, tamerId: string, tamerDigimonId: string): Promise<void>;
/** Declining the ＜Delay＞ digivolution still trashes the Option and leaves the host alone. */
export declare function expectDelayMayDecline(trainingId: string, hostId: string, targetId: string): Promise<void>;
/** A same-color card whose printed requirements the host fails is not a legal ＜Delay＞ target. */
export declare function expectDelayKeepsRequirements(trainingId: string, hostId: string, targetId: string): Promise<void>;
/**
 * Burst digivolution would return `tamer` to hand for a cost of 0; the ＜Delay＞ only offers an
 * ordinary digivolution, paying the printed cost minus 2 and leaving the Tamer in play.
 */
export declare function expectDelayDoesNotBurst(trainingId: string, cards: {
    host: string;
    tamer: string;
    target: string;
}, ordinaryCost: number, memoryGainedOnDigivolve?: number): Promise<void>;
/**
 * DNA digivolution would merge both hosts for a cost of 0; the ＜Delay＞ only digivolves 1
 * Digimon, for the printed cost minus 2, and the other host stays a separate Digimon.
 */
export declare function expectDelayDoesNotDna(trainingId: string, cards: {
    first: string;
    second: string;
    target: string;
}, ordinaryCost: number): Promise<void>;
/**
 * A Hybrid Digimon digivolves from hand onto a Tamer as if it were a level 3 Digimon: the Tamer
 * card becomes a digivolution card and is trashed like one when the Digimon is deleted.
 */
export declare function expectTamerBecomesDigivolutionCard(tamerId: string, hybridId: string): Promise<void>;
//# sourceMappingURL=qaRulings2.testSupport.d.ts.map