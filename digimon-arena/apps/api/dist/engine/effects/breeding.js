import { ArraySchema } from "@colyseus/schema";
import { CardKind, Permanent, Zone, requireCardDefinition, } from "@aegis/shared";
import { findPermanentInState, pushOnStack, setBreeding, setTopCard, takeTop, unshiftOnStack, } from "../state/access.js";
export function createBreedingVerbs(engine) {
    const state = engine.state;
    const playerOf = (seat) => state.players.find((p) => p.seat === seat);
    const permanentById = (permanentId) => findPermanentInState(state, permanentId);
    /**
     * Hatch: flip the top card of `seat`'s Digi-Egg deck and place it into the EMPTY breeding
     * slot as a fresh permanent (Comprehensive Rules §4-17-1). No-op (returns undefined) when
     * the Digi-Egg deck is empty or the breeding slot is already occupied — breeding is
     * single-occupancy and §6-4 only hatches into an empty area. The hatched Digi-Egg becomes
     * the breeding permanent's top card (face-up, unsuspended, inBreeding), seeded with the
     * definition DP (0 for a Digi-Egg, which has no DP).
     */
    const hatch = async (seat) => {
        const owner = playerOf(seat);
        if (owner === undefined)
            return undefined;
        if (owner.breeding !== undefined)
            return undefined; // breeding slot occupied
        if (owner.eggDeck.length === 0)
            return undefined; // empty Digi-Egg deck
        const egg = takeTop(owner, Zone.EggDeck);
        egg.faceUp = true;
        const permanent = new Permanent();
        permanent.permanentId = engine.nextPermanentId();
        permanent.controllerSeat = owner.seat;
        setTopCard(permanent, egg);
        permanent.stack = new ArraySchema();
        permanent.linked = new ArraySchema();
        const def = requireCardDefinition(egg.cardId);
        const dp = def.kinds.includes(CardKind.Digimon) ? def.dp : 0;
        permanent.baseDP = dp;
        permanent.currentDP = dp;
        permanent.isSuspended = false;
        permanent.inBreeding = true;
        setBreeding(owner, permanent);
        engine.emit({
            kind: "cardsMoved",
            instanceIds: [egg.instanceId],
            from: Zone.EggDeck,
            to: Zone.Breeding,
        });
        // Effect hatches open the same watcher window as the breeding-phase intent.
        // Await it so nested decisions finish before the parent effect continues.
        await engine.fireSubTrigger?.("whenHatch", { subjectPermanentId: permanent.permanentId });
        return permanent;
    };
    /**
     * Place the TOP card of `seat`'s Digi-Egg deck under `targetPermanentId` as a digivolution
     * card (BT13-007 / EX6-006 "place the top card of your Digi-Egg deck as this Digimon's
     * bottom digivolution card"). By default the card goes to the BOTTOM of the stack
     * (`stack[0]`); `belowTop` inserts it directly beneath the current top instead. No-op
     * (returns undefined) when the Digi-Egg deck is empty or the host permanent is missing.
     * The placed source is face-up unless the effect specifies otherwise (§4-7-5).
     */
    const placeUnderFromEggDeck = async (targetPermanentId, seat, opts) => {
        const owner = playerOf(seat);
        if (owner === undefined || owner.eggDeck.length === 0)
            return undefined;
        const host = permanentById(targetPermanentId);
        if (host === undefined)
            return undefined;
        const egg = takeTop(owner, Zone.EggDeck);
        egg.faceUp = true;
        if (opts?.belowTop)
            pushOnStack(host, egg);
        else
            unshiftOnStack(host, egg);
        engine.emit({
            kind: "cardsMoved",
            instanceIds: [egg.instanceId],
            from: Zone.EggDeck,
            to: Zone.BattleArea,
        });
        await engine.recomputeContinuousEffects?.();
        // Same SubTrigger seam placeUnder uses: a card was added to the host's digivolution cards.
        await engine.fireSubTrigger?.("onAddDigivolutionCards", {
            subjectPermanentId: targetPermanentId,
            addedDigivolutionCardInstanceIds: [egg.instanceId],
            addedDigivolutionCardsPosition: opts?.belowTop ? "top" : "bottom",
            byEffectSeat: seat,
        });
        return egg;
    };
    /**
     * Place the TOP card of `seat`'s Digi-Egg deck as `targetPermanentId`'s TOP digivolution card
     * (BT22-007 "place [Mother Eater]s as this Digimon's TOP digivolution cards"). Distinct from
     * `placeUnderFromEggDeck` (which goes to the BOTTOM): the card goes to the END of the stack
     * (the topmost digivolution card, just beneath the permanent's top card) and is REVEALED
     * (face-up — KB Q4856 "you must reveal the card to be placed"). No-op (returns undefined) when
     * the Digi-Egg deck is empty or the host permanent is missing.
     */
    const placeAsTopFromEggDeck = async (targetPermanentId, seat) => {
        const owner = playerOf(seat);
        if (owner === undefined || owner.eggDeck.length === 0)
            return undefined;
        const host = permanentById(targetPermanentId);
        if (host === undefined)
            return undefined;
        const egg = takeTop(owner, Zone.EggDeck);
        egg.faceUp = true; // revealed (Q4856)
        pushOnStack(host, egg); // top of the digivolution stack
        engine.emit({
            kind: "cardsMoved",
            instanceIds: [egg.instanceId],
            from: Zone.EggDeck,
            to: Zone.BattleArea,
        });
        await engine.recomputeContinuousEffects?.();
        await engine.fireSubTrigger?.("onAddDigivolutionCards", {
            subjectPermanentId: targetPermanentId,
            addedDigivolutionCardInstanceIds: [egg.instanceId],
            addedDigivolutionCardsPosition: "top",
            byEffectSeat: seat,
        });
        return egg;
    };
    return { hatch, placeUnderFromEggDeck, placeAsTopFromEggDeck };
}
