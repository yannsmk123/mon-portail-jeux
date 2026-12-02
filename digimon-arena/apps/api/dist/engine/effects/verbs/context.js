import { CardKind, EffectDuration, } from "@aegis/shared";
import { GameStateAccess } from "../../state/access.js";
import { ContinuousEffectLedger } from "../continuous.js";
import { SubTriggerRegistry } from "../subtriggers.js";
import { createSharedHelpers } from "./helpers.js";
function createContextState(engine) {
    const state = engine.state;
    const access = new GameStateAccess(state, engine.memory, (event) => engine.emit(event));
    const ledger = engine.modifiers;
    const continuous = engine.continuous ?? new ContinuousEffectLedger();
    const decoyCostPermanentIds = engine.decoyCostPermanentIds ?? new Set();
    const subTriggers = engine.subTriggers ?? new SubTriggerRegistry();
    const effectSeatStack = [];
    const effectSourceKindsStack = [];
    const effectSourcePermanentIdStack = [];
    const effectTargetsEmittedStack = [];
    /**
     * Tell the client that a keyword paid to prevent `saved`'s deletion. These keywords resolve
     * through a plain decision and then a silent board change, so without this the viewer sees
     * only the cost card leaving and a deletion that quietly did not happen. The battle path has
     * its own copy of these keywords (combat/controller.ts) and emits the same event.
     */
    const emitDeletionPrevented = (keyword, saved, paidPermanentId, paidCardId) => {
        engine.emit({
            kind: "deletionPrevented",
            keyword,
            seat: saved.controllerSeat,
            permanentId: saved.permanentId,
            ...(saved.topCard === undefined ? {} : { cardId: saved.topCard.cardId }),
            ...(paidPermanentId === undefined ? {} : { paidPermanentId }),
            ...(paidCardId === undefined ? {} : { paidCardId }),
        });
    };
    const currentHandAddProvenance = () => {
        const ownerSeat = effectSeatStack.at(-1);
        if (ownerSeat === undefined)
            return undefined;
        return {
            ownerSeat,
            isDigimonEffect: (effectSourceKindsStack.at(-1) ?? []).includes(CardKind.Digimon),
        };
    };
    const digiXrosZoneExpansions = new Map();
    const digiXrosExpansionIsActive = (entry, seat) => {
        if (entry.duration === EffectDuration.Permanent)
            return true;
        const currentTurn = state.turnCount;
        const currentTurnSeat = state.turnSeat;
        if (entry.duration === EffectDuration.UntilEachTurnEnd) {
            return currentTurn <= entry.activationTurnCount;
        }
        if (entry.duration === EffectDuration.UntilOwnerTurnEnd) {
            const ownerTurn = entry.activationTurnSeat === seat;
            const targetTurnCount = ownerTurn ? entry.activationTurnCount : entry.activationTurnCount + 1;
            return currentTurn <= targetTurnCount;
        }
        if (entry.duration === EffectDuration.UntilOpponentTurnEnd) {
            const opponentTurn = entry.activationTurnSeat !== seat;
            const targetTurnCount = opponentTurn ? entry.activationTurnCount : entry.activationTurnCount + 1;
            return currentTurn <= targetTurnCount;
        }
        // DigiXros expanders are normally turn-scoped/permanent. Treat an unsupported
        // finite marker conservatively as active for the activation turn only rather
        // than leaking it across a turn boundary.
        return currentTurn === entry.activationTurnCount || currentTurnSeat === entry.activationTurnSeat;
    };
    const activeDigiXrosExpansions = (seat) => {
        const entries = digiXrosZoneExpansions.get(seat) ?? [];
        const active = entries.filter((entry) => digiXrosExpansionIsActive(entry, seat));
        if (active.length !== entries.length) {
            if (active.length === 0)
                digiXrosZoneExpansions.delete(seat);
            else
                digiXrosZoneExpansions.set(seat, active);
        }
        return active;
    };
    const addDigiXrosExpansion = (seat, zones, duration, perPlay = false, pendingPlayInstanceId, materialLimits) => {
        const entries = digiXrosZoneExpansions.get(seat) ?? [];
        entries.push({
            zones: [...new Set(zones)],
            ...(materialLimits === undefined ? {} : { materialLimits: { ...materialLimits } }),
            duration,
            activationTurnCount: state.turnCount,
            activationTurnSeat: state.turnSeat,
            perPlay,
            ...(pendingPlayInstanceId === undefined ? {} : { pendingPlayInstanceId }),
        });
        digiXrosZoneExpansions.set(seat, entries);
    };
    const player = (seat) => access.player(seat);
    // Breeding/hatch effect verbs (the Digi-Egg-deck seam): hatch a Digi-Egg into the empty
    // breeding slot, or place the top of the Digi-Egg deck under a permanent as a digivolution
    // card. Kept in breeding.ts so the Digi-Egg-deck zone logic stays co-located.
    const dropPermanentLedgers = (permanentId) => {
        ledger.dropPermanent(permanentId);
        continuous.dropPermanent(permanentId);
        subTriggers.dropPermanent(permanentId);
    };
    /**
     * A stack peeled by an effect is checked as the position it came from, not as a newly played
     * card. Option and other non-field tops are invalid, and an ordinary no-DP Digi-Egg is invalid
     * as well (BT26-060 Q7082/Q7083); a DP-bearing Digi-Egg (Mother D-Reaper, for example) remains
     * a legal promoted top. A Tamer top stays in play as a Tamer (BT5-094 Q1372, BT17-011 Q2729).
     */
    const promotedTopNeedsInvalidRuleTrash = (definition) => {
        const isDigimon = definition.kinds.includes(CardKind.Digimon);
        const isTamer = definition.kinds.includes(CardKind.Tamer);
        const isDigiEgg = definition.kinds.includes(CardKind.DigiEgg);
        return !isDigimon && !isTamer && (!isDigiEgg || (definition.dp ?? 0) <= 0);
    };
    /** Whether the engine is currently re-firing persistent effects (see PrimitivesEngine). */
    const continuousPass = () => engine.inContinuousPass?.() ?? false;
    /** `{ continuous: true }` while re-firing persistent effects, else undefined. */
    const continuousOpt = () => continuousPass() ? { continuous: true } : undefined;
    /**
     * Modifier ledgers frame owner/opponent durations from the affected permanent's seat.
     * Printed durations are framed from the resolving effect's controller, so swap the two
     * relative boundaries when an effect grants a modifier to an opponent's permanent.
     */
    const durationForTarget = (permanentId, duration) => {
        if (duration !== EffectDuration.UntilOwnerTurnEnd && duration !== EffectDuration.UntilOpponentTurnEnd) {
            return duration;
        }
        const targetSeat = access.permanentById(permanentId)?.controllerSeat;
        const resolvingSeat = effectSeatStack.at(-1) ?? engine.controllerSeat();
        if (targetSeat === undefined || targetSeat === resolvingSeat)
            return duration;
        return duration === EffectDuration.UntilOwnerTurnEnd
            ? EffectDuration.UntilOpponentTurnEnd
            : EffectDuration.UntilOwnerTurnEnd;
    };
    return {
        sequences: { delayedMemorySequence: 0, stripSequence: 0 },
        customGrants: new Map(),
        engine,
        state,
        access,
        ledger,
        continuous,
        decoyCostPermanentIds,
        subTriggers,
        effectSeatStack,
        effectSourceKindsStack,
        effectSourcePermanentIdStack,
        effectTargetsEmittedStack,
        emitDeletionPrevented,
        currentHandAddProvenance,
        digiXrosZoneExpansions,
        digiXrosExpansionIsActive,
        activeDigiXrosExpansions,
        addDigiXrosExpansion,
        player,
        dropPermanentLedgers,
        promotedTopNeedsInvalidRuleTrash,
        continuousPass,
        continuousOpt,
        durationForTarget,
    };
}
/** The shared context, with both late-bound slots filled. */
export function createPrimitivesContext(engine) {
    const pc = {
        ...createContextState(engine),
        fx: undefined,
        helpers: undefined,
    };
    pc.helpers = createSharedHelpers(pc);
    return pc;
}
