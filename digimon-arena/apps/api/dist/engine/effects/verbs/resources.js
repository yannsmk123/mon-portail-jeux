import { CardKind, Zone, requireCardDefinition } from "@aegis/shared";
import { extractCardAt, insertCard } from "../../state/access.js";
import { isTimingActivationDisabled } from "../timingActivation.js";
/**
 * Drawing, memory, and the ledgers that restrict either.
 */
export function createResourcesVerbs(pc) {
    const { engine, continuous, continuousOpt, currentHandAddProvenance, durationForTarget, effectSeatStack, player } = pc;
    const draw = async (seat, n, opts) => {
        const p = player(seat);
        const drawn = [];
        const excluded = new Set(opts?.excludeInstanceIds ?? []);
        for (let i = 0; i < n; i++) {
            const drawIndex = p.deck.findIndex((card) => !excluded.has(card.instanceId));
            const top = drawIndex < 0 ? undefined : extractCardAt(p, Zone.Deck, drawIndex);
            if (top === undefined)
                break; // deck-out; loss handled by security-and-win-check
            top.faceUp = true; // now in hand, visible to its owner
            insertCard(p, Zone.Hand, top);
            drawn.push(top);
        }
        if (drawn.length > 0) {
            engine.emit({
                kind: "cardsMoved",
                instanceIds: drawn.map((c) => c.instanceId),
                from: Zone.Deck,
                to: Zone.Hand,
                handAddition: "draw",
                seat,
                ...(opts?.drawReason ? { drawReason: opts.drawReason } : {}),
            });
            // An effect Draw is an effect-driven hand addition ("when an effect adds cards to
            // your opponent's hand"/"...your hand"). The normal draw-phase draw routes through
            // GameEngine.drawCards, not this fx.draw, so it does not fire here. The digivolution
            // bonus draw is a rule draw even when an effect digivolves (Q2862).
            if (opts?.drawReason === "digivolution")
                return drawn;
            const addedToHand = {
                instanceIds: drawn.map((c) => c.instanceId),
                byEffect: currentHandAddProvenance(),
            };
            await engine.fireSubTrigger?.("whenEffectAddsToOpponentHand", { effectAddedToHandSeat: seat, addedToHand });
            await engine.fireSubTrigger?.("whenEffectAddsToHand", { effectAddedToHandSeat: seat, addedToHand });
        }
        return drawn;
    };
    const gainMemory = (amount) => {
        engine.memory.gainMemory(amount, "gainMemory");
    };
    const gainMemoryForSeat = (seat, amount, opts) => {
        engine.memory.addMemoryForSeat(seat, amount, "gainMemory", {
            isTamerEffect: opts?.isTamerEffect ?? false,
        });
    };
    const restrictMemoryGain = (seat, duration) => {
        continuous.addMemoryGainPolicy(seat, duration, continuousOpt());
    };
    const restrictCostReduction = (seat, costType, duration) => {
        continuous.addCostReductionBlock(seat, costType, duration, continuousOpt());
    };
    const restrictUnsuspendedDigivolve = (seat, sourceSeat, duration) => {
        continuous.addUnsuspendedDigivolveProhibition(seat, sourceSeat, duration);
    };
    const restrictPlay = (seat, sourceSeat, match, mode, duration, byEffectOnly, provenance) => {
        continuous.addPlayProhibition(seat, sourceSeat, match, mode, duration, {
            ...continuousOpt(),
            byEffectOnly,
            ...provenance,
        });
    };
    const isPlayProhibited = (seat, cardId, mode, fromZone) => {
        const def = requireCardDefinition(cardId);
        // CR 4-6: a DUAL used as an Option has Option information, not its Digimon kind/DP.
        // Keep genuine Option prohibitions and the original definition on actual play/move paths.
        const activeDefinition = mode === "useOption"
            ? {
                ...def,
                kinds: [CardKind.Option],
                colors: def.optionColorRequirements ?? def.colors,
                dp: 0,
                level: undefined,
            }
            : def;
        return continuous.isPlayBlocked(seat, activeDefinition, mode === "useOption" ? "play" : mode, true, fromZone);
    };
    const disableSecurityEffect = (attackerPermanentId, sourceKind, duration) => {
        continuous.addSecurityEffectDisable(attackerPermanentId, sourceKind, duration, continuousOpt());
    };
    const disableSecurityEffectsForSeat = (attackerSeat, sourceKind, duration) => {
        continuous.addSecurityEffectDisableForSeat(attackerSeat, sourceKind, duration, continuousOpt());
    };
    const disableTimingEffect = (permanentId, timings, duration) => {
        continuous.addEffectTimingDisable(permanentId, timings, durationForTarget(permanentId, duration), continuousOpt());
    };
    const disableTimingEffectsForPlayer = (seat, timings, duration, matches) => {
        const ownerSeat = effectSeatStack.at(-1) ?? engine.controllerSeat();
        continuous.addPlayerEffectTimingDisable(seat, ownerSeat, timings, duration, matches, continuousOpt());
    };
    const isTimingEffectDisabled = (permanentId, timing) => isTimingActivationDisabled(continuous, permanentId, timing);
    const declareWinner = (seat) => {
        if (engine.win)
            engine.win.declareWinner(seat, "effect");
    };
    const setMemory = (value) => {
        engine.memory.setMemory(value, "setMemory");
    };
    const setMemoryForSeat = (seat, value) => {
        engine.memory.setMemoryForSeat(seat, value, "setMemory");
    };
    const announceSuppressedDpModifier = (permanentId, delta) => {
        engine.emit({ kind: "dpModifierApplied", permanentId, delta });
    };
    return {
        draw,
        gainMemory,
        gainMemoryForSeat,
        restrictMemoryGain,
        restrictCostReduction,
        restrictUnsuspendedDigivolve,
        restrictPlay,
        isPlayProhibited,
        disableSecurityEffect,
        disableSecurityEffectsForSeat,
        disableTimingEffect,
        disableTimingEffectsForPlayer,
        isTimingEffectDisabled,
        declareWinner,
        setMemory,
        setMemoryForSeat,
        announceSuppressedDpModifier,
    };
}
