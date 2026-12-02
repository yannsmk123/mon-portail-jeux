import { encodeRuntimeGraph } from "#api/engine/snapshot/encodeRuntimeGraph";
import { decodeRuntimeGraph } from "#api/engine/snapshot/decodeRuntimeGraph";
import { triggerKeyOf } from "./triggerKeyOf.js";
export class ResolutionPlan {
    constructor() {
        this.order = [];
        this.presets = new Map();
        this.seen = new Set();
        this.activationKeys = new Map();
        this.usedKeys = new Set();
        this.grantSourceInstances = new Map();
    }
    getRuntimeState() {
        return {
            order: this.order,
            presets: this.presets,
            seen: this.seen,
            activationKeys: this.activationKeys,
            usedKeys: this.usedKeys,
            grantSourceInstances: this.grantSourceInstances,
        };
    }
    restoreRuntimeState(state) {
        if (!isResolutionPlanState(state)) {
            throw new Error("Invalid resolution plan state");
        }
        this.order = state.order;
        this.presets = state.presets;
        this.seen = state.seen;
        this.activationKeys = state.activationKeys;
        this.usedKeys = state.usedKeys;
        this.grantSourceInstances = state.grantSourceInstances;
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
        this.restoreRuntimeState(decodeRuntimeGraph({ snapshot, createCallback: callbacks?.create.bind(callbacks), objects, references }));
    }
    /** Keep each event's key stable as earlier activations leave this window's pending list. */
    keyFor(collected) {
        // A granted effect follows the Digimon through evolution. Keep the first
        // physical source anchor for this window while retaining distinct events
        // and independently materialized grant copies below.
        let sourceInstanceId = collected.source.instanceId;
        if (collected.grantedEffectId !== undefined) {
            const prior = this.grantSourceInstances.get(collected.grantedEffectId);
            if (prior === undefined)
                this.grantSourceInstances.set(collected.grantedEffectId, sourceInstanceId);
            else
                sourceInstanceId = prior;
        }
        const base = triggerKeyOf(collected, sourceInstanceId);
        const identity = collected.activationIdentity;
        if (identity === undefined) {
            this.usedKeys.add(base);
            return base;
        }
        let keys = this.activationKeys.get(identity);
        if (keys === undefined) {
            keys = new Map();
            this.activationKeys.set(identity, keys);
        }
        const existing = keys.get(base);
        if (existing !== undefined)
            return existing;
        let key = base;
        let occurrence = 1;
        while (this.usedKeys.has(key))
            key = `${base}/activation-${++occurrence}`;
        this.usedKeys.add(key);
        keys.set(base, key);
        return key;
    }
    /** Record a controller's answer to `offered`. Keys it orders move to the front; earlier plans keep the rest. */
    adopt(order, optionalAnswers = {}, offered = order) {
        this.order = [...order, ...this.order.filter((key) => !order.includes(key))];
        for (const key of [...offered, ...order])
            this.seen.add(key);
        for (const [key, accept] of Object.entries(optionalAnswers))
            this.presets.set(key, accept);
    }
    /** The planned key to resolve next, or undefined when no ordered key is offered or an offered key is new. */
    nextOf(offered) {
        if (!offered.every((key) => this.seen.has(key)))
            return undefined;
        return this.order.find((key) => offered.includes(key));
    }
    /** The preset answer (true = use, false = skip) for this effect's yes/no questions, if any. */
    presetFor(key) {
        return this.presets.get(key);
    }
}
function isResolutionPlanState(value) {
    if (value === null || typeof value !== "object") {
        return false;
    }
    const state = value;
    if (!Array.isArray(state.order) ||
        !state.order.every((key) => typeof key === "string") ||
        !(state.presets instanceof Map) ||
        !(state.seen instanceof Set) ||
        !(state.activationKeys instanceof Map) ||
        !(state.usedKeys instanceof Set) ||
        !(state.grantSourceInstances instanceof Map)) {
        return false;
    }
    return ([...state.presets].every(([key, answer]) => typeof key === "string" && typeof answer === "boolean") &&
        [...state.activationKeys].every(([identity, keys]) => identity !== null &&
            (typeof identity === "object" || typeof identity === "function") &&
            keys instanceof Map &&
            [...keys].every(([base, key]) => typeof base === "string" && typeof key === "string")) &&
        [...state.seen].every((key) => typeof key === "string") &&
        [...state.usedKeys].every((key) => typeof key === "string") &&
        [...state.grantSourceInstances].every(([id, source]) => Number.isSafeInteger(id) && id >= 0 && typeof source === "string"));
}
