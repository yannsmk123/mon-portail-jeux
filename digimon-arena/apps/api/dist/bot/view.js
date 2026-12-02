import { CardKind, Phase, getCardDefinition } from "@aegis/shared";
import { digivolveValidatorByState } from "#api/engine/gameEngine/digivolveValidatorByState";
/**
 * A flat, allocation-cheap snapshot of everything the bot's policy is allowed to see,
 * taken fresh before each decision.
 *
 * Two reasons this exists rather than the policy reading `GameState` directly:
 *   - the synchronized schema is `ArraySchema`/optional-heavy, so every scoring site
 *     would otherwise repeat the same defensive unwrapping;
 *   - it pins the bot to public information plus its own private zones, exactly what a
 *     human in that seat can see. Nothing here reads the opponent's hand, deck, or
 *     face-down security.
 */
/** The memory gauge may travel up to 10 toward the opponent, so this is the spend ceiling. */
const GAUGE_RANGE = 10;
/** Security stack size a match starts with; stands in for an opponent seat we cannot read. */
const FULL_SECURITY_STACK = 5;
function toArray(value) {
    if (value === undefined)
        return [];
    return Array.from(value);
}
/**
 * Size of a zone, preferring the real array (the bot runs server-side and shares the
 * authoritative state) and falling back to the synchronized count mirror, which is only
 * refreshed before a broadcast and can therefore lag.
 */
function zoneSize(zone, mirroredCount) {
    if (zone !== undefined)
        return zone.length;
    return mirroredCount ?? 0;
}
function parseActivatable(json) {
    if (json === undefined || json === "")
        return [];
    try {
        const parsed = JSON.parse(json);
        return Array.isArray(parsed) ? parsed : [];
    }
    catch {
        return [];
    }
}
function legalDigivolveCosts(validator, seat, instanceId, bases) {
    const costs = {};
    for (const base of bases) {
        const check = validator(seat, { type: "digivolve", instanceId, permanentId: base.permanentId });
        if (check.ok)
            costs[base.permanentId] = check.cost;
    }
    return costs;
}
function toUnit(permanent) {
    const cardId = permanent.topCard?.cardId;
    const definition = cardId === undefined ? undefined : getCardDefinition(cardId);
    return {
        permanentId: permanent.permanentId,
        attackRedirectTargets: { ...permanent.attackRedirectTargets },
        topCardInstanceId: permanent.topCard?.instanceId,
        cardId,
        definition,
        dp: permanent.currentDP ?? 0,
        level: definition?.level ?? 0,
        suspended: permanent.isSuspended === true,
        inBreeding: permanent.inBreeding === true,
        cannotDigivolve: permanent.cannotDigivolve === true,
        cannotSuspend: permanent.cannotSuspend === true,
        keywords: toArray(permanent.keywords),
        securityAttack: permanent.securityAttack ?? 1,
        canAttackPlayer: permanent.canAttackPlayer === true,
        attackablePermanentIds: toArray(permanent.attackablePermanentIds),
        activatableEffects: parseActivatable(permanent.activatableEffectsJson),
    };
}
/**
 * Build the snapshot for `seat`. Returns undefined when the seat has no PlayerState
 * yet (the room seats the bot before setup runs), so callers can simply skip acting.
 */
export function buildBotView(state, seat) {
    const players = toArray(state.players);
    const me = players[seat];
    const opponentSeat = (seat === 0 ? 1 : 0);
    const opponent = players[opponentSeat];
    if (me === undefined)
        return undefined;
    const board = toArray(me.battleArea).map(toUnit);
    const breeding = me.breeding === undefined ? undefined : toUnit(me.breeding);
    const opponentBoard = toArray(opponent?.battleArea).map(toUnit);
    const memory = state.memory ?? 0;
    const isMyTurn = state.turnSeat === seat;
    // Mirrors the engine's MemoryGauge.maxAffordable: the remaining distance this seat
    // can push the shared gauge toward the opponent's extreme.
    const maxAffordable = isMyTurn ? memory + GAUGE_RANGE : GAUGE_RANGE - memory;
    // Only a Digimon or Tamer supplies a color for an Option's printed requirement
    // (Comprehensive Rules §4-21-2); a hatched Digi-Egg counts as a Digimon while it sits
    // in the raising area. This mirrors the engine's own play-time gate.
    const ownFieldColors = new Set();
    for (const unit of [...board, breeding]) {
        if (unit === undefined)
            continue;
        const supplies = isDigimonCard(unit.definition) ||
            isTamerCard(unit.definition) ||
            (unit.inBreeding && isDigiEggCard(unit.definition));
        if (!supplies)
            continue;
        for (const color of unit.definition?.colors ?? [])
            ownFieldColors.add(color);
    }
    const validator = isMyTurn && state.phase === Phase.Main ? digivolveValidatorByState.get(state) : undefined;
    const bases = breeding === undefined ? board : [...board, breeding];
    const hand = toArray(me.hand).map((card) => {
        const definition = getCardDefinition(card.cardId);
        return {
            instanceId: card.instanceId,
            cardId: card.cardId,
            definition,
            activatableEffects: parseActivatable(card.activatableEffectsJson),
            ...(validator === undefined || !isDigimonCard(definition)
                ? {}
                : { digivolveCosts: legalDigivolveCosts(validator, seat, card.instanceId, bases) }),
        };
    });
    return {
        seat,
        opponentSeat,
        phase: state.phase,
        turnSeat: state.turnSeat,
        gameOver: state.gameOver === true,
        memory,
        maxAffordable,
        freeMemory: isMyTurn ? Math.max(0, memory) : 0,
        hand,
        board,
        breeding,
        opponentBoard,
        securityCount: zoneSize(me.security, me.securityCount),
        // An unseated opponent (the room seats the bot before setup runs) has no zones at all,
        // and reporting that as "no security left" would score every attack as lethal. Report a
        // full stack instead: the safe reading of an unknown board is the least urgent one.
        opponentSecurityCount: opponent === undefined ? FULL_SECURITY_STACK : zoneSize(opponent.security, opponent.securityCount),
        deckCount: zoneSize(me.deck, me.deckCount),
        eggDeckCount: zoneSize(me.eggDeck, me.eggDeckCount),
        trashCount: toArray(me.trash).length,
        opponentTrashCardIds: toArray(opponent?.trash).map((card) => card.cardId),
        readyAttackers: board.filter((unit) => !unit.suspended && (unit.canAttackPlayer || unit.attackablePermanentIds.length > 0)),
        ownFieldColors,
    };
}
/** Cards that are Digimon (and therefore attack, digivolve, and hold the board). */
export function isDigimonCard(definition) {
    return definition?.kinds.includes(CardKind.Digimon) === true;
}
export function isTamerCard(definition) {
    return definition?.kinds.includes(CardKind.Tamer) === true;
}
export function isOptionCard(definition) {
    return definition?.kinds.includes(CardKind.Option) === true;
}
export function isDigiEggCard(definition) {
    return definition?.kinds.includes(CardKind.DigiEgg) === true;
}
