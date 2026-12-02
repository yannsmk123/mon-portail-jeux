import { digivolveCost } from "./candidates.js";
import { DEFAULT_BOT_PROFILE } from "./profiles.js";
import { answerDecisionWith } from "./policy.js";
import { isDigimonCard, isOptionCard } from "./view.js";
/**
 * The original hard-coded heuristic policy, preserved verbatim in behavior.
 *
 * It is kept only so `benchmark.test.ts` has a fixed baseline to prove the
 * evaluation-driven policy against; nothing in production selects it. Its strategy was:
 *
 *   Breeding: hatch when empty, keep a young Digimon in the raising area while it can
 *     still be digivolved this turn, deploy at Lv.4+.
 *   Main: attack security with every unsuspended Digimon, biggest first; then prefer
 *     digivolving over hard-playing, spending into negative memory at most once a turn.
 *   Blocking: always decline.
 *
 * The combat-prompt answers (counter / alliance / evade / barrier) are new; the original
 * simply never answered them, which stalls a bot-vs-bot match because those engine
 * windows await a response. They are answered here the least opinionated way possible so
 * the baseline stays a baseline.
 */
/** A Digimon at this level or above is mature enough to leave the raising area. */
const BREEDING_DEPLOY_LEVEL = 4;
export function createBaselinePolicy() {
    let crossedZeroThisTurn = false;
    const rejectedAttackers = new Set();
    return {
        name: "baseline",
        onTurnStart() {
            crossedZeroThisTurn = false;
            rejectedAttackers.clear();
        },
        chooseBreedingAction(view) {
            const breeding = view.breeding;
            if (breeding === undefined) {
                return view.eggDeckCount > 0 ? { type: "hatchEgg" } : { type: "endPhase" };
            }
            if (breeding.level < 3)
                return { type: "endPhase" };
            if (breeding.level >= BREEDING_DEPLOY_LEVEL || !canDigivolveOnto(view, breeding)) {
                return { type: "moveFromBreeding", permanentId: breeding.permanentId };
            }
            return { type: "endPhase" };
        },
        chooseMainAction(view) {
            const attacker = [...view.board]
                .filter((unit) => !unit.suspended && unit.cardId !== undefined && !rejectedAttackers.has(unit.permanentId))
                .sort((left, right) => right.dp - left.dp)[0];
            if (attacker !== undefined) {
                return { type: "attack", attackerPermanentId: attacker.permanentId, target: { kind: "player" } };
            }
            const develop = bestDevelopAction(view);
            if (develop === undefined)
                return { type: "endPhase" };
            if (view.memory - develop.cost >= 0)
                return develop.intent;
            if (crossedZeroThisTurn)
                return { type: "endPhase" };
            crossedZeroThisTurn = true;
            return develop.intent;
        },
        chooseBlockResponse(_view, context) {
            if (context.mustBlock) {
                const blockerPermanentId = context.eligibleBlockerIds[0];
                if (blockerPermanentId !== undefined)
                    return { type: "declareBlock", blockerPermanentId };
            }
            return { type: "declineBlock" };
        },
        chooseCounterResponse(_view, _context) {
            return { type: "respondCounter" };
        },
        chooseAllianceResponse(_view, _context) {
            return { type: "respondAlliance" };
        },
        chooseEvadeResponse(_view, permanentId) {
            return { type: "respondEvade", permanentId, accept: true };
        },
        chooseBarrierResponse(_view, permanentId) {
            return { type: "respondBarrier", permanentId, accept: false };
        },
        answerDecision(view, request) {
            if (request.kind === "mulligan")
                return { type: "mulligan", keep: true };
            if (request.kind === "selectCards" || request.kind === "chooseTargets") {
                const min = request.options?.min ?? 0;
                const instanceIds = request.options?.allowedTargetCombinations !== undefined
                    ? (request.options.allowedTargetCombinations[0] ?? [])
                    : (request.options?.candidateInstanceIds ?? []).slice(0, min);
                return {
                    type: "respondDecision",
                    decisionId: request.decisionId,
                    response: request.kind === "selectCards"
                        ? { kind: "selectCards", instanceIds }
                        : { kind: "chooseTargets", instanceIds },
                };
            }
            return answerDecisionWith(view, request, DEFAULT_BOT_PROFILE);
        },
        noteRejected(intent) {
            if (intent.type === "attack")
                rejectedAttackers.add(intent.attackerPermanentId);
        },
    };
}
function bestDevelopAction(view) {
    // The original preferred a digivolution over a hard play whenever both existed.
    return bestDigivolve(view) ?? bestPlay(view);
}
function bestDigivolve(view) {
    const bases = view.breeding === undefined ? view.board : [...view.board, view.breeding];
    let best;
    for (const card of view.hand) {
        if (!isDigimonCard(card.definition))
            continue;
        for (const base of bases) {
            if (base.cardId === undefined || base.cannotDigivolve)
                continue;
            const cost = digivolveCost(card.cardId, base.cardId, {
                inBreeding: base.inBreeding,
                controlledUnits: view.board,
            });
            if (cost === undefined || cost > view.maxAffordable)
                continue;
            const value = (card.definition?.level ?? 0) * 100 - cost;
            if (best === undefined || value > best.value) {
                best = {
                    intent: { type: "digivolve", permanentId: base.permanentId, instanceId: card.instanceId },
                    cost,
                    value,
                };
            }
        }
    }
    return best;
}
function bestPlay(view) {
    let best;
    for (const card of view.hand) {
        const definition = card.definition;
        if (!isDigimonCard(definition) || isOptionCard(definition) || definition === undefined)
            continue;
        if (definition.playCost > view.maxAffordable)
            continue;
        const value = definition.dp - definition.playCost;
        if (best === undefined || value > best.value) {
            best = { intent: { type: "playCard", instanceId: card.instanceId }, cost: definition.playCost, value };
        }
    }
    return best;
}
function canDigivolveOnto(view, base) {
    if (base.cardId === undefined || base.cannotDigivolve)
        return false;
    return view.hand.some((card) => isDigimonCard(card.definition) &&
        (digivolveCost(card.cardId, base.cardId, {
            inBreeding: base.inBreeding,
            controlledUnits: view.board,
        }) ?? Number.POSITIVE_INFINITY) <= view.maxAffordable);
}
