import { trackResolutionEnvironment } from "#api/engine/effects/resolution/trackResolutionEnvironment";
import { EffectTiming } from "@aegis/shared";
import { createEffectContext, createGameAccess, gatherTriggeredEffects } from "./context.js";
import { effectiveKinds, effectiveNames, effectiveTraits } from "./continuous.js";
import { resolveTiming } from "./stack.js";
import { isTimingActivationDisabled } from "./timingActivation.js";
/**
 * The granted effects that existed when the environment's triggering event occurred. An
 * ability acquired while its timing window is already resolving did not exist then and
 * cannot trigger retroactively (BT10-011 Q1940); one granted to a card that has since left
 * the field still triggered from that event (BT12-105 Q2241).
 */
export function eventGrantSnapshot(env, listCandidateInstances) {
    const customEffectGrants = [
        ...(env.triggerInfo?.customEffectGrantsSnapshot ?? env.continuous.listCustomEffectGrants()),
    ];
    return {
        stackEffectConferrals: [
            ...(env.triggerInfo?.stackEffectConferralsSnapshot ?? env.continuous.listStackEffectConferrals()),
        ],
        customEffectGrants,
        recipientFollowingGrantIds: grantIdsAnchoredOnCandidates(customEffectGrants, listCandidateInstances),
        onDeletionAtEndOfAttackProjections: [
            ...(env.triggerInfo?.onDeletionAtEndOfAttackProjectionsSnapshot ??
                env.continuous.listOnDeletionAtEndOfAttackProjections().map((projection) => projection.permanentId)),
        ],
    };
}
function grantIdsAnchoredOnCandidates(grants, listCandidateInstances) {
    if (grants.length === 0 || listCandidateInstances === undefined)
        return [];
    const candidateIds = new Set(listCandidateInstances().map((instance) => instance.instanceId));
    return grants.flatMap((grant) => grant.grantId !== undefined && candidateIds.has(grant.instanceId) ? [grant.grantId] : []);
}
/**
 * Assemble a {@link ResolutionEnv} from the framework {@link EffectEnvironment}
 * (state + fx + ask + tracker) and the engine {@link ResolutionDeps}. `collect`
 * delegates straight to `gatherTriggeredEffects` with a FRESHLY listed candidate
 * set each pass; `makeContext` reuses the framework's EffectContext factory bound to
 * the same state/fx/ask the env carries.
 */
export function buildResolutionEnv(env, deps, grantSnapshot = eventGrantSnapshot(env, deps.listCandidateInstances)) {
    const environment = {
        runtimeObjects: env.runtimeObjects,
        runtimeCallbacks: env.runtimeCallbacks,
        registerPendingEffects: deps.registerPendingEffects,
        turnSeat: deps.turnSeat,
        tracker: env.tracker,
        collect: (timing) => [
            ...gatherTriggeredEffects(env, timing, deps.listCandidateInstances(), grantSnapshot),
            ...(deps.collectPending?.() ?? []),
        ],
        makeContext: (collected) => createEffectContext({
            source: collected.source,
            // Carry the firing window's TriggerInfo into the resolution context (was hardcoded
            // `{}`), so a triggered effect's resolve() can read the trigger source — e.g. "that
            // attacking Digimon" (P-064 attackerPermanentId) or "the Digimon that digivolved"
            // (BT19-080 subjectPermanentId). Collection (context.ts:309) already binds env.triggerInfo
            // for the canTrigger/`when` check; resolution must use the SAME trigger or a deferred
            // resolve (after an optional/cost decision) loses the source.
            trigger: collected.triggerInfo ?? env.triggerInfo ?? {},
            // Third arg (linkCostReduction) mirrors gatherTriggeredEffects (context.ts:303-307)
            // and GameEngine.buildEffectContext: without it, a Link action resolved from a
            // TRIGGERED effect (e.g. BT24-038's OnPlay Link) reads the () => 0 default inside
            // createGameAccess and ignores any active <Link +N> cost-reduction grant (BT25-004).
            game: Object.assign(createGameAccess(env.state, (id) => env.continuous.linkMaxDelta(id), (id, traits) => env.continuous.linkCostReduction(id, traits), env.hasKeyword, env.digivolvedThisTurn, (permanentId, timing) => isTimingActivationDisabled(env.continuous, permanentId, timing), env.effectiveColors, env.colorRequirementWaived, env.colorRequirementAlternatives, env.canDeclareAttack, (permanentId, printedTraits) => effectiveTraits(env.continuous, permanentId, printedTraits), (permanentId, printedKinds) => effectiveKinds(env.continuous, permanentId, printedKinds), env.baseGrantedDigivolve, undefined, (id, traits) => env.continuous.linkCostReductionGrant(id, traits), (permanent, printedName) => effectiveNames(env.continuous, permanent, printedName), env.battleOpponentOf), { runtimeCallbacks: env.runtimeCallbacks, runtimeObjects: env.runtimeObjects }),
            fx: env.fxForSource?.(collected.source) ?? env.fx,
            ask: env.ask,
            usage: env.tracker,
            // Provenance the client shows next to a decision: the PRINTED window the effect is
            // tagged with ("[When Attacking]"), which is the IR trigger, not the engine's internal
            // EffectTiming name for it. Hand-written effects that carry no IR trigger fall back to
            // the enum name.
            activeTiming: collected.effect.irTrigger ?? (collected.timing === undefined ? undefined : EffectTiming[collected.timing]),
            activeEffectText: collected.effect.description,
            activeEffectKey: collected.effect.effectKey,
            conferredToPermanentId: collected.conferredToPermanentId,
            conferralGranterInstanceId: collected.conferralGranterInstanceId,
            discardedStackSourceProof: collected.discardedStackSourceProof,
        }),
        ruleProcess: deps.ruleProcess,
        isGameOver: deps.isGameOver,
        chooseOrder: deps.chooseOrder,
        askOptional: deps.askOptional,
        onResolved: deps.onResolved,
        onResolving: deps.onResolving,
        onLapsed: deps.onLapsed,
        onActivating: deps.onActivating,
        onWithoutLegalOutcome: deps.onWithoutLegalOutcome,
        betweenEffects: deps.betweenEffects,
    };
    trackResolutionEnvironment({
        framework: env,
        environment,
        payload: {
            trigger: env.triggerInfo ?? {},
            grants: grantSnapshot,
            dependencies: deps,
        },
    });
    return environment;
}
/**
 * Build the env and resolve a timing window in one call — the exact body
 * `GameEngine.fireTiming` should adopt once it constructs an EffectEnvironment
 * (state + createPrimitives + createDecisionApi + a per-turn UseTracker) and a
 * ResolutionDeps (createResolverDecisions + candidate-zone enumeration + the rule
 * sweep). Until then `fireTiming` stays a documented no-op.
 */
export async function runTiming(timing, env, deps) {
    await resolveTiming(timing, buildResolutionEnv(env, deps));
}
