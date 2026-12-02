import { Permanent, EffectTiming, type CardInstance, type GameState, type Seat, type ServerEvent } from "@aegis/shared";
/**
 * Breeding/hatch effect verbs (subsystem: effect-primitives; sources: documented behavior hatch +
 * breeding-area helpers, Comprehensive Rules §4-17 "Hatching a Digi-Egg" and §6-4
 * "Breeding Phase").
 *
 * These are the EFFECT-DRIVEN forms of the breeding mechanic — a card effect that hatches
 * a Digi-Egg or that places the top of the Digi-Egg deck under a Digimon as a digivolution
 * card. They are NOT the breeding-PHASE player verbs: there is no Phase.Breeding gate and no
 * once-per-turn breeding limit (the effect's own timing/condition gates that). The battle
 * ↔ breeding MOVE verb (P-130/P-143) already lives in primitives.ts as `movePermanentZone`;
 * what was genuinely missing — and what this module adds — is the Digi-Egg-DECK seam: the
 * existing loose-card helpers (`removeLooseInstance`/`placeUnder`) never scan `eggDeck`, so a
 * hatch or an egg-deck place-under had no faithful primitive to compose.
 *
 * Server-authoritative: the engine performs the zone move from the real Digi-Egg deck into
 * the real breeding slot / digivolution stack. A client never supplies a breeding-area
 * mutation; it only signals the intent to use the effect.
 */
/** What the breeding verbs need from the engine (a narrow port, same seam as PrimitivesEngine). */
export interface BreedingEngine {
    readonly state: GameState;
    emit(event: ServerEvent): void;
    nextPermanentId(): string;
    /** Refresh derived inherited/static state before placement watchers inspect the host. */
    recomputeContinuousEffects?: () => Promise<void>;
    fireTiming?: (timing: EffectTiming, trigger?: import("./EffectContext.js").TriggerInfo) => Promise<void>;
    fireSubTrigger?: (event: import("./EffectContext.js").SubTriggerEventName, payload?: import("./EffectContext.js").TriggerInfo) => Promise<void>;
}
export interface BreedingVerbs {
    hatch: (seat: Seat) => Promise<Permanent | undefined>;
    placeUnderFromEggDeck: (targetPermanentId: string, seat: Seat, opts?: {
        belowTop?: boolean;
    }) => Promise<CardInstance | undefined>;
    placeAsTopFromEggDeck: (targetPermanentId: string, seat: Seat) => Promise<CardInstance | undefined>;
}
export declare function createBreedingVerbs(engine: BreedingEngine): BreedingVerbs;
//# sourceMappingURL=breeding.d.ts.map