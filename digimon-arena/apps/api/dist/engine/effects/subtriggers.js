import { bumpEngineMutationClock } from "#api/engine/mutationClock/bumpEngineMutationClock";
import { EngineRuntimeObjectKind } from "#api/engine/snapshot/context/EngineRuntimeObjectKind";
import { encodeRuntimeGraph } from "#api/engine/snapshot/encodeRuntimeGraph";
import { decodeRuntimeGraph } from "#api/engine/snapshot/decodeRuntimeGraph";
import { effectProvenanceKinds } from "./effectProvenance.js";
/** Narrows a `ReplacementSubscription` to the "prevent" variant (with a real `preventCheck`). */
export function isPreventReplacement(r) {
    return r.mode === "prevent";
}
/** Narrows a `ReplacementSubscription` to the "instead" variant (with a real `apply`). */
export function isInsteadReplacement(r) {
    return r.mode === "instead";
}
/** Narrows a `ReplacementSubscription` to the "redirect" variant (with a real `redirectTo`). */
export function isRedirectReplacement(r) {
    return r.mode === "redirect";
}
export class SubTriggerRegistry {
    constructor() {
        this.subs = [];
        this.replacements = [];
        this.seq = 0;
        this.activeResolutionDepth = 0;
        /**
         * The `windowToken` each `oncePerTiming` subscription last fired for (by subscription
         * id). Persists ACROSS `fire()` calls — unlike the rest of this registry's per-call
         * locals — so a subscription that already fired for windowToken W is skipped on a
         * later `fire()` call that shares W, and fires again once a genuinely different (or
         * absent) windowToken is passed. See {@link fire}.
         */
        this.oncePerTimingFiredFor = new Map();
        /**
         * [Once Per Turn] reducers whose activation is still paying its cost. The turn ledger is only
         * marked once `activate` returns, so a digivolution nested inside that cost would otherwise
         * be offered the same reducer again (BT25-087 Thomas H. Norstein, Discord 1555674174369042583).
         */
        this.activatingOncePerTurnKeys = new Set();
    }
    getRuntimeState() {
        this.assertSnapshotBoundary();
        return {
            subscriptions: this.subs,
            replacements: this.replacements,
            sequence: this.seq,
            oncePerTimingFiredFor: this.oncePerTimingFiredFor,
        };
    }
    snapshot({ callbacks, objects, references } = {}) {
        return encodeRuntimeGraph({
            value: this.getRuntimeState(),
            describeCallback: callbacks?.describe.bind(callbacks),
            describeObject: objects?.describe.bind(objects),
            references,
        });
    }
    restore({ snapshot, callbacks, objects, references }) {
        this.assertSnapshotBoundary();
        this.restoreRuntimeState(decodeRuntimeGraph({
            snapshot,
            createCallback: callbacks?.create.bind(callbacks),
            objects,
            references,
        }));
    }
    restoreRuntimeState(state) {
        this.assertSnapshotBoundary();
        if (!isSubTriggerRegistryState(state)) {
            throw new Error("Invalid subtrigger registry snapshot");
        }
        this.subs = state.subscriptions;
        this.replacements = state.replacements;
        this.seq = state.sequence;
        this.oncePerTimingFiredFor = state.oncePerTimingFiredFor;
    }
    assertSnapshotBoundary() {
        if (this.activeResolutionDepth !== 0 || this.activatingOncePerTurnKeys.size > 0) {
            throw new Error("Cannot snapshot or restore during a subtrigger resolution or cost payment");
        }
    }
    oncePerTimingKey(sub) {
        return sub.oncePerTimingIdentity ?? sub.id;
    }
    /**
     * Install a delayed/triggered sub-effect. Returns its id (for manual removal).
     *
     * Throws when the subscription can NEVER fire: a `matches` predicate needs a bound
     * `ctx` to evaluate against, which requires an anchor (`sourcePermanentId` or
     * `sourceInstanceId`, or a retained `activationContext`); with none, `fire()` can only take the genuinely
     * anchor-less no-context path, which itself requires `matches` to be absent — so
     * "has `matches`, has no anchor" is a structurally dead subscription (the eighth
     * engine gap, the corresponding regression coverage). This used to
     * typecheck and then silently never fire; failing loudly at install time turns
     * that class of bug into an immediate crash instead of a mystery.
     */
    subscribe(sub) {
        if ("activationContext" in sub && sub.activationContext !== undefined) {
            sub.activationContext.game?.runtimeObjects?.track({
                value: sub.activationContext,
                key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value,
            });
        }
        if (sub.matches !== undefined &&
            sub.sourcePermanentId === undefined &&
            sub.sourceInstanceId === undefined &&
            sub.activationContext === undefined) {
            throw new Error(`SubTriggerRegistry.subscribe: "${sub.description}" installs a \`matches\` gate for event ` +
                `"${sub.event}" with no sourcePermanentId AND no sourceInstanceId — this subscription can ` +
                `never resolve a context and would silently never fire. Anchor it to the installing card's ` +
                `permanent/instance or retain the activating resolution context.`);
        }
        if (sub.oncePerTurnKey !== undefined) {
            const existing = this.subs.find((candidate) => candidate.event === sub.event &&
                candidate.oncePerTurnKey === sub.oncePerTurnKey &&
                (candidate.dedupeKey ?? "") === (sub.dedupeKey ?? ""));
            if (existing !== undefined)
                return existing.id;
        }
        const id = this.seq++;
        const ordinal = this.findFreeIdenticalInstallOrdinal(sub);
        this.subs.push({ ...sub, id, ...(ordinal > 1 ? { identicalInstallOrdinal: ordinal } : {}) });
        return id;
    }
    findFreeIdenticalInstallOrdinal(sub) {
        const taken = new Set(this.subs
            .filter((candidate) => candidate.oncePerTurnKey === undefined &&
            candidate.event === sub.event &&
            candidate.sourcePermanentId === sub.sourcePermanentId &&
            candidate.sourceInstanceId === sub.sourceInstanceId &&
            candidate.dedupeKey === sub.dedupeKey &&
            candidate.description === sub.description)
            .map((candidate) => candidate.identicalInstallOrdinal ?? 1));
        let ordinal = 1;
        while (taken.has(ordinal)) {
            ordinal += 1;
        }
        return ordinal;
    }
    /** Install a replacement effect. Returns its id. */
    subscribeReplacement(sub) {
        if ("activationContext" in sub && sub.activationContext !== undefined) {
            sub.activationContext.game?.runtimeObjects?.track({
                value: sub.activationContext,
                key: EngineRuntimeObjectKind.EFFECT_CONTEXT.value,
            });
        }
        // Only interactive cost reductions can be consumed after activation. Narrow both
        // discriminated unions before reading that mode-specific field; DNA-memory, instead,
        // prevent, and redirect replacements intentionally do not carry it.
        const subConsumesOnActivate = sub.mode === "reduceCost" && sub.consumeOnActivate === true;
        // A declined resident cost remains installed between payment windows. Only explicit
        // registration provenance makes it reusable: printed timing also labels triggered grants.
        const residentReduction = sub.mode === "reduceCost" && sub.residentReduction === true;
        const existingIndex = this.replacements.findIndex((replacement) => replacement.event === sub.event &&
            replacement.mode === sub.mode &&
            replacement.sourcePermanentId === sub.sourcePermanentId &&
            replacement.sourceInstanceId === sub.sourceInstanceId &&
            sub.activationIdentity !== undefined &&
            (!subConsumesOnActivate || residentReduction) &&
            (!(replacement.mode === "reduceCost" && replacement.consumeOnActivate === true) ||
                (residentReduction && replacement.residentReduction === true)) &&
            replacement.activationIdentity === sub.activationIdentity);
        const existing = this.replacements[existingIndex];
        if (existing !== undefined) {
            // A resident reduction is re-derived in every payment window, and its amount is a
            // snapshot of the board at registration ("reduce by 1 for each of this Digimon's
            // digivolution cards"). Keeping the earlier window's record would charge the old count
            // (BT13-007 paid for 1 source while holding 2), so the fresh derivation replaces it.
            if (residentReduction && existing.mode === "reduceCost" && existing.residentReduction === true) {
                this.replacements[existingIndex] = { ...sub, id: existing.id };
            }
            return existing.id;
        }
        const id = this.seq++;
        // The spread below loses the sub/mode correlation TS tracks on the discriminated union
        // (it widens to the members' common shape) — `sub`'s own type already guarantees the
        // mode-specific fields (e.g. `preventCheck` on "prevent") are present, so re-assert it.
        this.replacements.push({ ...sub, id });
        return id;
    }
    /** Active subscriptions for an event (optionally filtered to a source permanent). */
    subscriptionsFor(event, sourcePermanentId) {
        return this.subs.filter((s) => s.event === event &&
            s.appliesOnEntry !== true &&
            (sourcePermanentId === undefined || s.sourcePermanentId === sourcePermanentId));
    }
    entryGrants() {
        return this.subs.filter((s) => s.appliesOnEntry === true);
    }
    /** Active granted effects anchored to a permanent, for its public inspector. */
    grantedEffectTextsFor(permanentId) {
        return this.subs
            .filter((sub) => sub.sourcePermanentId === permanentId && sub.grantedEffectText !== undefined)
            .map((sub) => sub.grantedEffectText);
    }
    /**
     * Fire every subscription matching `event` (and, when given, `sourcePermanentId`),
     * running each body with a freshly bound context the engine supplies. A subscription
     * carrying a `matches` predicate is skipped when that predicate returns false for the
     * fired event's payload (the captured `sourceFilter` gate — e.g. "a GREEN Tamer"); a
     * subscription without `matches` always fires. One-shot subscriptions are removed
     * after they fire. Returns how many actually ran (post-filter), not how many were
     * subscribed.
     *
     * @param windowToken Identifies the caller's notion of "one timing window" for
     *   `oncePerTiming` subscriptions (KB Q2814 / BT2-053): when TWO separate `fire()`
     *   calls for the same event pass the SAME `windowToken` (e.g. both plays of "play 2
     *   Diaboromon Tokens" tagged with that single resolving effect's identity), an
     *   `oncePerTiming` subscription runs at most once across both calls. Omitted (or a
     *   fresh value each call) means every call is its own window, so the subscription
     *   fires on each call that matches — this is the caller's responsibility to wire; the
     *   registry only enforces dedup for callers that supply a stable, shared token.
     * @param turnLedger Backs `oncePerTurnKey` gating (the printed `[Once Per Turn]` on a
     *   persistent effect's watcher). Omitted => `oncePerTurnKey` is not enforced (callers
     *   that never install such watchers need not wire it).
     */
    async fire(event, makeContext, sourcePermanentId, windowToken, turnLedger, skip, announce) {
        const matching = this.subscriptionsFor(event, sourcePermanentId);
        return this.fireSnapshot(matching, makeContext, windowToken, turnLedger, skip, announce);
    }
    /**
     * Fire subscriptions captured at the moment their event happened. Once an event has created a
     * pending trigger, a continuous-effect recompute must not erase it before the current effect
     * finishes resolving (BT6-044's security-trash cost followed by its six-card reveal).
     */
    async fireSnapshot(matching, makeContext, windowToken, turnLedger, skip, announce, oncePerTurnSnapshotKeys, oncePerTurnSuccessfulKeys) {
        this.activeResolutionDepth++;
        try {
            let fired = 0;
            const successfulOncePerTurnKeys = oncePerTurnSuccessfulKeys ?? new Set();
            // A snapshot represents one event. Capture shared [Once Per Turn] budget once at entry so
            // distinct action-path clauses with the same key can all resolve in this event; the ledger
            // remains authoritative for every later event. GameEngine passes its ordered-window capture
            // explicitly because those bodies resolve through separate fireSnapshot calls.
            const snapshotKeys = oncePerTurnSnapshotKeys ??
                new Set(matching
                    .filter((sub) => sub.oncePerTurnKey !== undefined && !turnLedger?.hasFired(sub.oncePerTurnKey))
                    .map((sub) => sub.oncePerTurnKey)
                    .filter((key, index, keys) => keys.indexOf(key) === index));
            for (const sub of matching) {
                // Already resolved by the caller: the timing window that shares this event resolved it
                // through the same ledgers (GameEngine.withPendingSubTriggers). Filtered here rather than
                // by pre-filtering the caller's list, so the await chain reaching a body is unchanged.
                if (skip?.(sub) === true)
                    continue;
                // oncePerTiming: skip when this subscription already fired for the SAME window
                // (persists across fire() calls, unlike a per-call local — see oncePerTimingFiredFor).
                if (sub.oncePerTiming &&
                    windowToken !== undefined &&
                    this.oncePerTimingFiredFor.get(this.oncePerTimingKey(sub)) === windowToken) {
                    continue;
                }
                // oncePerTurnKey: skip when this (stable, recompute-surviving) key already fired a
                // watcher this turn.
                if (sub.oncePerTurnKey !== undefined &&
                    turnLedger?.hasFired(sub.oncePerTurnKey) &&
                    !snapshotKeys.has(sub.oncePerTurnKey))
                    continue;
                // A watcher whose anchor source has left the field yields no context — skip it
                // (its subscription should already have been dropped on leave; this is a guard).
                const ctx = makeContext(sub);
                if (ctx === undefined) {
                    // An ANCHOR-LESS delayed one-shot (no sourcePermanentId, no sourceInstanceId)
                    // deliberately survives its installer's deletion (BT1-021's end-of-turn memory
                    // loss; KB Q882: the effect "has already activated"). It needs no bound context and
                    // carries no payload predicate, so run its body directly. Anchored watchers (either
                    // form) keep the skip-on-missing-anchor guard instead — `subscribe()` guarantees a
                    // `matches`-bearing sub always has one of the two anchors, so this branch is reached
                    // by that combination only when it is the intentional, contextless BT1-021 shape.
                    if (sub.sourcePermanentId === undefined && sub.sourceInstanceId === undefined && sub.matches === undefined) {
                        this.markFired(sub, windowToken, turnLedger);
                        const resolved = announce?.(sub, undefined);
                        await sub.run(undefined);
                        resolved?.();
                        if (sub.oncePerTurnKey !== undefined)
                            successfulOncePerTurnKeys.add(sub.oncePerTurnKey);
                        fired += 1;
                    }
                    continue;
                }
                if (sub.matches !== undefined && !sub.matches(ctx)) {
                    continue;
                }
                // A lone watcher bypasses the ordering path, so its live activation gates must also be
                // enforced here. Otherwise a self-suspending Tamer that is still suspended announces an
                // activation its body then fails to pay for.
                if (sub.canFire !== undefined && !sub.canFire(ctx))
                    continue;
                if (sub.hasLegalOutcome !== undefined && !sub.hasLegalOutcome(ctx))
                    continue;
                this.markFired(sub, windowToken, turnLedger);
                const resolved = announce?.(sub, ctx);
                // Every triggered watcher is an effect resolution. Keep the resolving seat/kinds on
                // the same stack used by ordinary timing effects so nested verbs retain effect
                // provenance (for example, a Tamer's PlaceUnder must publish byEffectSeat).
                const sourceKinds = effectProvenanceKinds(ctx, { isLinked: sub.isLinkedSource });
                ctx.effectSourceKinds = sourceKinds;
                ctx.fx?.enterEffectResolution?.(ctx.source.ownerSeat, sourceKinds, ctx.source.permanent?.()?.permanentId);
                try {
                    await sub.run(ctx);
                }
                finally {
                    ctx.fx?.leaveEffectResolution?.();
                }
                resolved?.();
                if (sub.oncePerTurnKey !== undefined &&
                    ctx.oncePerTurnActivationDeclined === true &&
                    ctx.oncePerTurnActivationChosen !== true) {
                    // A shared same-event snapshot may contain several action-path clauses. A declined
                    // sibling rolls back only its provisional mark; once any sibling has succeeded, the
                    // shared [Once Per Turn] budget must remain consumed even with a Set-backed ledger that
                    // cannot represent multiple provisional marks.
                    if (!successfulOncePerTurnKeys.has(sub.oncePerTurnKey))
                        turnLedger?.unmarkFired?.(sub.oncePerTurnKey);
                    ctx.oncePerTurnActivationDeclined = false;
                }
                else if (sub.oncePerTurnKey !== undefined) {
                    successfulOncePerTurnKeys.add(sub.oncePerTurnKey);
                }
                fired += 1;
            }
            return fired;
        }
        finally {
            this.activeResolutionDepth--;
            if (matching.length > 0)
                bumpEngineMutationClock();
        }
    }
    /**
     * Record that `sub` has fired. Called BEFORE its body runs, not after: a watcher body
     * can re-enter `fire()` for its own event (EX4-012's [Once Per Turn] "when an opponent's
     * Digimon is deleted, delete their highest-DP Digimon" runs a Delete, and
     * `deletePermanent` fires `onDeletionOf` over each subject while it is still a live
     * permanent). Marking afterwards leaves every gate open for the whole nested chain, so
     * the watcher re-fires itself without bound — unbounded ASYNC recursion, which allocates
     * on the heap instead of overflowing the stack and so exhausts the process rather than
     * throwing. A watcher has fired the moment its body starts, so marking here is also the
     * semantically correct point.
     */
    markFired(sub, windowToken, turnLedger) {
        if (sub.oncePerTiming && windowToken !== undefined) {
            this.oncePerTimingFiredFor.set(this.oncePerTimingKey(sub), windowToken);
        }
        if (sub.oncePerTurnKey !== undefined)
            turnLedger?.markFired(sub.oncePerTurnKey);
        if (sub.once)
            this.subs = this.subs.filter((s) => s.id !== sub.id);
    }
    /**
     * The net play/digivolve cost reduction from active replacement effects.
     * @param into For `wouldDigivolve`: the definition of the card being digivolved
     *   INTO. Replacements that carry an `intoMatches` predicate apply only when this
     *   definition satisfies it. Absent (or absent `intoMatches`) ⇒ no filtering.
     */
    costReductionFor(event, source, into, turnBudget) {
        let sum = 0;
        const consumedKeys = new Set();
        const consumedReplacementIds = new Set();
        const sourcePermanentId = typeof source === "string" ? source : source?.permanentId;
        for (const r of this.replacements) {
            // Interactive reductions are activated by the pay-time play seam when a turn ledger is
            // supplied. A ledger-free registry read is also used as an observability/query seam for
            // resident replacements (including [Breeding] effects), where the installed reduction is
            // expected to be visible without consuming its once-per-turn activation.
            if (r.event !== event || r.mode !== "reduceCost" || (r.activate !== undefined && turnBudget !== undefined))
                continue;
            if (r.appliesTo !== undefined) {
                if (typeof source === "string") {
                    if (r.sourcePermanentId !== source)
                        continue;
                }
                else if (source === undefined || !r.appliesTo(source))
                    continue;
            }
            else if (sourcePermanentId !== undefined && r.sourcePermanentId !== sourcePermanentId)
                continue;
            if (r.intoMatches !== undefined && into !== undefined && !r.intoMatches(into))
                continue;
            if (r.oncePerTurnKey !== undefined && turnBudget?.hasFired(r.oncePerTurnKey))
                continue;
            const reduction = into !== undefined && r.amountForInto !== undefined ? r.amountForInto(into) : (r.amount ?? 0);
            sum += reduction;
            if (r.oncePerTurnKey !== undefined && reduction > 0)
                consumedKeys.add(r.oncePerTurnKey);
            if (r.consumeOnActivate === true && reduction > 0)
                consumedReplacementIds.add(r.id);
        }
        if (turnBudget?.consume === true) {
            for (const key of consumedKeys)
                turnBudget.markFired(key);
            if (consumedReplacementIds.size > 0) {
                this.replacements = this.replacements.filter((r) => !consumedReplacementIds.has(r.id));
            }
        }
        return sum;
    }
    /** Apply each global DNA cost modifier once when at least one material matches it. */
    dnaCostReductionFor(materials, into) {
        return this.replacements.reduce((sum, replacement) => {
            if (replacement.event !== "wouldDigivolve" || replacement.mode !== "reduceCost")
                return sum;
            if (replacement.activate !== undefined)
                return sum;
            if (replacement.intoMatches !== undefined && !replacement.intoMatches(into))
                return sum;
            if (replacement.appliesTo !== undefined) {
                return materials.some((material) => replacement.appliesTo(material)) ? sum + (replacement.amount ?? 0) : sum;
            }
            return materials.some((material) => material.permanentId === replacement.sourcePermanentId)
                ? sum + (replacement.amount ?? 0)
                : sum;
        }, 0);
    }
    /** Memory rewards from material-anchored effects for a completed DNA digivolution, one per effect. */
    dnaMemoryGainsFor(materialPermanentIds, into) {
        const materials = new Set(materialPermanentIds);
        const gains = [];
        for (const replacement of this.replacements) {
            if (replacement.event !== "wouldDigivolve" || replacement.mode !== "gainMemoryOnDna")
                continue;
            if (replacement.sourcePermanentId === undefined || !materials.has(replacement.sourcePermanentId))
                continue;
            if (replacement.intoMatches !== undefined && !replacement.intoMatches(into))
                continue;
            gains.push({
                sourcePermanentId: replacement.sourcePermanentId,
                amount: replacement.amount,
                description: replacement.description,
                ...(replacement.activationIdentity === undefined ? {} : { activationIdentity: replacement.activationIdentity }),
                ...(replacement.activationTiming === undefined ? {} : { timing: replacement.activationTiming }),
            });
        }
        return gains;
    }
    /** Sum memory rewards from material-anchored effects for a completed DNA digivolution. */
    dnaMemoryGainFor(materialPermanentIds, into) {
        return this.dnaMemoryGainsFor(materialPermanentIds, into).reduce((sum, gain) => sum + gain.amount, 0);
    }
    /** Whether a passive reduction may affect pay-time affordability; does not consume it. */
    hasPassiveReductionsFor(event) {
        return this.replacements.some((replacement) => replacement.event === event && replacement.mode === "reduceCost" && replacement.activate === undefined);
    }
    /** Read-only applicability check using the same target gates as play-time payment. */
    hasApplicablePlayReductions(seat, target, into, turnBudget, originZone) {
        return this.replacements.some((replacement) => {
            if (replacement.event !== "wouldBePlayed" || replacement.mode !== "reduceCost")
                return false;
            const interactive = replacement.activate !== undefined;
            if (interactive && replacement.controllerSeat !== seat)
                return false;
            if (replacement.oncePerTurnKey !== undefined && turnBudget.hasFired(replacement.oncePerTurnKey))
                return false;
            if (replacement.appliesTo !== undefined) {
                if (!replacement.appliesTo(target, interactive ? originZone : undefined))
                    return false;
            }
            else if ((!interactive || replacement.sourcePermanentId !== undefined) &&
                replacement.sourcePermanentId !== target.permanentId)
                return false;
            return replacement.intoMatches === undefined || replacement.intoMatches(into);
        });
    }
    /** Potential reduction used only by the affordability gate before an interactive cost is paid. */
    hasInteractiveReductionsFor(event, seat) {
        return this.replacements.some((replacement) => replacement.event === event &&
            replacement.mode === "reduceCost" &&
            replacement.activate !== undefined &&
            replacement.controllerSeat === seat);
    }
    hasInteractiveReductionForSource(event, seat, sourceInstanceId, activationIdentityPrefix, turnBudget) {
        return this.replacements.some((replacement) => replacement.event === event &&
            replacement.mode === "reduceCost" &&
            replacement.activate !== undefined &&
            replacement.controllerSeat === seat &&
            replacement.sourceInstanceId === sourceInstanceId &&
            replacement.activationIdentity?.startsWith(activationIdentityPrefix) === true &&
            (replacement.oncePerTurnKey === undefined || turnBudget?.hasFired(replacement.oncePerTurnKey) !== true));
    }
    /** Potential reduction used only by the affordability gate before an interactive cost is paid. */
    potentialInteractiveReductionFor(event, seat, target, into, turnBudget, originZone, baseAsDigimon) {
        return this.replacements.reduce((sum, replacement) => {
            if (replacement.event !== event || replacement.mode !== "reduceCost")
                return sum;
            if (replacement.activate === undefined || replacement.controllerSeat !== seat)
                return sum;
            if (replacement.oncePerTurnKey !== undefined && turnBudget?.hasFired(replacement.oncePerTurnKey))
                return sum;
            if (replacement.appliesTo !== undefined) {
                if (!replacement.appliesTo(target, originZone, baseAsDigimon))
                    return sum;
            }
            else if (replacement.sourcePermanentId !== undefined && replacement.sourcePermanentId !== target.permanentId)
                return sum;
            if (replacement.intoMatches !== undefined && !replacement.intoMatches(into))
                return sum;
            return sum + (replacement.potentialAmount?.(target, into) ?? replacement.amount ?? 0);
        }, 0);
    }
    /** Pay and consume interactive reductions for the imminent digivolve. */
    async activateInteractiveReductionsFor(event, seat, target, into, evolvingInstanceId, buildContext, turnBudget, materials, originZone, baseAsDigimon, remainingCost) {
        this.activeResolutionDepth++;
        try {
            let reduction = 0;
            const consumed = new Set();
            for (const replacement of this.replacements) {
                if (replacement.event !== event || replacement.mode !== "reduceCost")
                    continue;
                if (replacement.activate === undefined || replacement.controllerSeat !== seat)
                    continue;
                if (replacement.optionalWithoutActivationCost === true &&
                    remainingCost !== undefined &&
                    remainingCost - reduction <= 0)
                    continue;
                const oncePerTurnKey = replacement.oncePerTurnKey;
                if (oncePerTurnKey !== undefined &&
                    (turnBudget?.hasFired(oncePerTurnKey) === true || this.activatingOncePerTurnKeys.has(oncePerTurnKey)))
                    continue;
                if (replacement.appliesTo !== undefined) {
                    if (!replacement.appliesTo(target, originZone, baseAsDigimon))
                        continue;
                }
                else if (replacement.sourcePermanentId !== undefined && replacement.sourcePermanentId !== target.permanentId)
                    continue;
                if (replacement.intoMatches !== undefined && !replacement.intoMatches(into))
                    continue;
                const sourcePermanentId = replacement.sourcePermanentId;
                const ctx = sourcePermanentId === undefined
                    ? replacement.activationContext
                    : buildContext(sourcePermanentId, replacement.sourceInstanceId);
                if (ctx === undefined)
                    continue;
                // Resident reducers survive a declined payment window. Their printed turn
                // restriction must still hold when a later play consults that subscription.
                // Triggered grants retain the duration established by their resolving effect.
                if (replacement.residentReduction === true &&
                    ((replacement.activationTiming === "YourTurn" && ctx.game.state.turnSeat !== ctx.source.ownerSeat) ||
                        (replacement.activationTiming === "OpponentsTurn" && ctx.game.state.turnSeat === ctx.source.ownerSeat)))
                    continue;
                if (replacement.activationTiming !== undefined)
                    ctx.activeTiming = replacement.activationTiming;
                if (replacement.activationEffectText !== undefined)
                    ctx.activeEffectText = replacement.activationEffectText;
                if (oncePerTurnKey !== undefined)
                    this.activatingOncePerTurnKeys.add(oncePerTurnKey);
                let activated;
                try {
                    activated = await replacement.activate(ctx, target, into, evolvingInstanceId, materials, baseAsDigimon);
                }
                finally {
                    if (oncePerTurnKey !== undefined)
                        this.activatingOncePerTurnKeys.delete(oncePerTurnKey);
                }
                if (!activated) {
                    continue;
                }
                reduction += typeof activated === "number" ? activated : (replacement.amount ?? 0);
                if (oncePerTurnKey !== undefined)
                    turnBudget?.markFired(oncePerTurnKey);
                if (replacement.consumeOnActivate === true)
                    consumed.add(replacement.id);
            }
            if (consumed.size > 0)
                this.replacements = this.replacements.filter((replacement) => !consumed.has(replacement.id));
            return reduction;
        }
        finally {
            this.activeResolutionDepth--;
            bumpEngineMutationClock();
        }
    }
    /** Active "prevent"/"instead" replacements for an event. */
    replacementsFor(event, sourcePermanentId) {
        return this.replacements.filter((r) => r.event === event &&
            r.mode !== "reduceCost" &&
            (sourcePermanentId === undefined || r.sourcePermanentId === sourcePermanentId));
    }
    /** Resolve `instead` replacements at the pay-time `wouldBePlayed` seam. */
    async activateInsteadReplacementsFor(event, target, buildContext, turnBudget, onApplicable) {
        this.activeResolutionDepth++;
        try {
            if (event !== "wouldBePlayed")
                return 0;
            const candidates = this.replacements.filter((replacement) => replacement.event === event && replacement.mode === "instead");
            let activated = 0;
            const targets = Array.isArray(target) ? target : [target];
            for (const replacement of candidates) {
                const sourcePermanentId = replacement.sourcePermanentId;
                if (sourcePermanentId === undefined)
                    continue;
                const qualifyingTargets = [];
                const candidateInstanceIds = new Map();
                const candidateContexts = new Map();
                for (const candidate of targets) {
                    const candidateContext = buildContext(sourcePermanentId, replacement.sourceInstanceId, candidate.topCard?.instanceId);
                    if (candidateContext === undefined)
                        continue;
                    candidateContexts.set(candidate, candidateContext);
                    if (replacement.appliesToPending !== undefined && !replacement.appliesToPending(candidateContext, candidate))
                        continue;
                    if (replacement.appliesToPending === undefined &&
                        replacement.appliesTo !== undefined &&
                        !replacement.appliesTo(candidateContext, candidate.permanentId))
                        continue;
                    qualifyingTargets.push(candidate);
                    const candidateInstanceId = candidate.topCard?.instanceId ?? candidateContext.trigger?.wouldBePlayedInstanceId;
                    if (candidateInstanceId !== undefined)
                        candidateInstanceIds.set(candidate, candidateInstanceId);
                }
                if (qualifyingTargets.length === 0)
                    continue;
                const qualifyingIds = qualifyingTargets
                    .map((candidate) => candidateInstanceIds.get(candidate))
                    .filter((id) => id !== undefined);
                if (qualifyingIds.length === 0)
                    continue;
                const ctx = candidateContexts.get(qualifyingTargets[0]) ??
                    buildContext(sourcePermanentId, replacement.sourceInstanceId, qualifyingIds[0]);
                if (ctx === undefined)
                    continue;
                ctx.trigger = {
                    ...(ctx.trigger ?? {}),
                    wouldBePlayedInstanceId: qualifyingIds[0],
                    wouldBePlayedInstanceIds: qualifyingIds,
                };
                onApplicable?.(replacement, qualifyingIds);
                if (replacement.oncePerTurnKey !== undefined && turnBudget?.hasFired(replacement.oncePerTurnKey))
                    continue;
                const result = await replacement.apply(ctx);
                if (result === false)
                    continue;
                activated += 1;
                if (replacement.oncePerTurnKey !== undefined)
                    turnBudget?.markFired(replacement.oncePerTurnKey);
            }
            return activated;
        }
        finally {
            this.activeResolutionDepth--;
            bumpEngineMutationClock();
        }
    }
    /** Drop every subscription anchored to a permanent (when it leaves the field). */
    dropPermanent(permanentId) {
        for (const s of this.subs) {
            if (s.sourcePermanentId === permanentId)
                this.oncePerTimingFiredFor.delete(this.oncePerTimingKey(s));
        }
        this.subs = this.subs.filter((s) => s.sourcePermanentId !== permanentId);
        this.replacements = this.replacements.filter((r) => r.sourcePermanentId !== permanentId);
    }
    /**
     * Drop every GRANTED timed watcher whose `expiresOnTurnEndOf` seat's turn just ended
     *. Called by the engine's turn-end duration sweep,
     * mirroring the modifier/continuous ledgers' `sweep`. Watchers without an expiry are
     * untouched (they live until their anchor leaves the field).
     */
    sweepExpired(turnEndSeat) {
        this.subs = this.subs.filter((s) => s.expiresOnTurnEndOf !== turnEndSeat);
        this.replacements = this.replacements.filter((r) => r.expiresOnTurnEndOf !== turnEndSeat);
    }
    /**
     * Drop every CONTINUOUS subscription (those re-derived by a persistent / static / `[Breeding]`
     * effect), leaving one-shot installs from triggered windows intact. Called at the start of the
     * engine's continuous-recompute pass so the static effects can be re-derived from a clean slate
     * without double-subscribing — mirroring `ContinuousEffectLedger.clearContinuous` and the
     * modifier ledger. Without this, a `Static`/`[Breeding]` `reduceCost` `Replacement` (and any
     * `SubTrigger` watcher) re-subscribes on every recompute and `costReductionFor` sums them to
     * N, 2N, 3N… across the multiple recomputes per turn. Granted/timed watchers (BT23-056's
     * `startOfYourMainPhase`, until-owner-turn-end installs) are NOT continuous and survive.
     */
    clearContinuous() {
        this.subs = this.subs.filter((s) => !s.continuous);
        this.replacements = this.replacements.filter((r) => !r.continuous);
    }
    nonContinuousCount() {
        let count = 0;
        for (const sub of this.subs)
            if (sub.continuous !== true)
                count++;
        for (const replacement of this.replacements)
            if (replacement.continuous !== true)
                count++;
        return count;
    }
    identityMark() {
        return this.seq;
    }
    continuousIdentitiesWithin(from, until) {
        const within = (entry) => entry.continuous !== true || (entry.id >= from && entry.id < until);
        return this.subs.every(within) && this.replacements.every(within);
    }
    advanceContinuousIdentities(from, until) {
        const offset = this.seq - from;
        this.subs = this.subs.map((sub) => (sub.continuous ? { ...sub, id: sub.id + offset } : sub));
        this.replacements = this.replacements.map((replacement) => replacement.continuous ? { ...replacement, id: replacement.id + offset } : replacement);
        this.seq += until - from;
    }
    /** Clear everything (fresh match). */
    reset() {
        this.subs = [];
        this.replacements = [];
        this.seq = 0;
        this.oncePerTimingFiredFor.clear();
    }
}
function isSubTriggerRegistryState(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const state = value;
    if (!Array.isArray(state.subscriptions) ||
        !Array.isArray(state.replacements) ||
        !(state.oncePerTimingFiredFor instanceof Map) ||
        !Number.isSafeInteger(state.sequence) ||
        state.sequence < 0) {
        return false;
    }
    const identities = new Set();
    for (const entry of [...state.subscriptions, ...state.replacements]) {
        if (entry === null ||
            typeof entry !== "object" ||
            !Number.isSafeInteger(entry.id) ||
            entry.id < 0 ||
            entry.id >= state.sequence ||
            identities.has(entry.id)) {
            return false;
        }
        identities.add(entry.id);
    }
    return state.subscriptions.every((entry) => typeof entry.run === "function");
}
