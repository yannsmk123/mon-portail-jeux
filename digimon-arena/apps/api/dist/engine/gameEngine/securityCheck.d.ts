import { type CardInstance, type Seat } from "@aegis/shared";
import { type SecurityCheckOptions, type SecurityCheckReason } from "../security/index.js";
import { effectsOf } from "../effects/collect.js";
import type { GameEngine } from "../GameEngine.js";
export declare function engineRunSecurityCheck(engine: GameEngine, defenderSeat: Seat, attackerPermanentId: string, reason?: SecurityCheckReason, options?: SecurityCheckOptions): Promise<void>;
/**
 * Resolve a revealed security card's [Security] effect, if it has one (subsystem:
 * effect-stack-resolution + effect-framework). Looks up the card's registered
 * module for effects filed under {@link EffectTiming.SecuritySkill}; if any
 * trigger, it runs them through the same ordered stack resolver every other timing
 * uses (scoped to engine one card so only its security effect fires). Returns true
 * when at least one security effect ACTUALLY activated: an effect that could not
 * activate, or an optional the owner declined, leaves the card to be trashed as if it
 * had no security effect (KB Q886).
 *
 * The checked card has already left security (CR 13-1-6). Exact source lookup and
 * [Security] self-relocation use its temporary checked-card context.
 *
 * Resolved as a single ordered pass over the card's own security effects rather
 * than through the re-collecting `runTiming` fixpoint: a [Security] effect
 * activates once when the card is flipped (the source activates the single
 * security skill), and the card leaves the security zone as part of resolving, so
 * a re-collection of the same instance must not re-offer it.
 */
export declare function resolveSecurityEffect(engine: GameEngine, card: CardInstance, attackerPermanentId: string, securityWasFaceUp?: boolean): Promise<boolean>;
/**
 * The [Security] effects of `card` that would activate under engine attacker right now —
 * the shared lookup behind both {@link resolveSecurityEffect} and the
 * `hasSecurityEffect` reveal hint, so the hint can never disagree with what resolves.
 *
 * Security-effect disable (DisableSecurityEffect, the security half of the source rule
 * implementation split): while the attacker carries the disable, engine flipped card's
 * {Security} effect does not activate at all. Reporting none lets the security loop trash
 * an Option (KB Q886) and battle a Digimon normally.
 */
export declare function securityEffectsFor(engine: GameEngine, card: CardInstance, attackerPermanentId: string, securityWasFaceUp?: boolean): ReturnType<typeof effectsOf>;
export declare function payBarrierSecurityCost(engine: GameEngine, seat: Seat, interruptsEffect: boolean): Promise<void>;
//# sourceMappingURL=securityCheck.d.ts.map