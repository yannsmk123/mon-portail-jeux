import { ContinuousEffectLedger } from "#api/engine/effects/continuous";
import { ModifierLedger } from "#api/engine/effects/modifiers";
import { SubTriggerRegistry } from "#api/engine/effects/subtriggers";
import { bumpEngineMutationClock } from "#api/engine/mutationClock/bumpEngineMutationClock";
import { LEDGER_READ_ONLY_MEMBERS } from "#api/engine/mutationClock/LEDGER_READ_ONLY_MEMBERS";
const CHANGE_RULES = new Map([
    [
        SubTriggerRegistry,
        new Map([
            ["fire", { kind: "delegates" }],
            ["fireSnapshot", { kind: "changesWhen", changes: (_ledger, args) => args[0].length > 0 }],
            ["sweepExpired", { kind: "signature", signature: collectionSizes }],
        ]),
    ],
    [
        ContinuousEffectLedger,
        new Map([
            [
                "takeExpiredAffectationRecipients",
                {
                    kind: "changesWhen",
                    changes: (ledger) => fieldOf(ledger, "expiredAffectationRecipients").size > 0,
                },
            ],
            ["sweep", { kind: "signature", signature: collectionSizes }],
        ]),
    ],
    [
        ModifierLedger,
        new Map([
            [
                "sweep",
                {
                    kind: "signature",
                    signature: (ledger) => `${collectionSizes(ledger)}|${skippedTurnEnds(ledger, "playerDpModifiers")}|${skippedTurnEnds(ledger, "dpModifiers")}`,
                },
            ],
        ]),
    ],
]);
let installed = false;
export function installLedgerMutationClock() {
    if (installed)
        return;
    installed = true;
    for (const [ledgerClass, readOnly] of LEDGER_READ_ONLY_MEMBERS) {
        const rules = CHANGE_RULES.get(ledgerClass);
        const skipped = new Set(readOnly);
        for (const name of Object.getOwnPropertyNames(ledgerClass.prototype)) {
            if (name === "constructor" || skipped.has(name))
                continue;
            const descriptor = Object.getOwnPropertyDescriptor(ledgerClass.prototype, name);
            const rule = rules?.get(name);
            if (typeof descriptor.value === "function") {
                if (rule?.kind === "delegates")
                    continue;
                Object.defineProperty(ledgerClass.prototype, name, {
                    ...descriptor,
                    value: rule === undefined
                        ? bumpingMethod(descriptor.value)
                        : ruledMethod(descriptor.value, rule),
                });
            }
            else if (descriptor.get !== undefined || descriptor.set !== undefined) {
                Object.defineProperty(ledgerClass.prototype, name, {
                    ...descriptor,
                    ...(descriptor.get === undefined ? {} : { get: bumpingMethod(descriptor.get) }),
                    ...(descriptor.set === undefined ? {} : { set: bumpingMethod(descriptor.set) }),
                });
            }
        }
    }
}
function bumpingMethod(method) {
    return function (...args) {
        bumpEngineMutationClock();
        return method.apply(this, args);
    };
}
function ruledMethod(method, rule) {
    if (rule.kind === "changesWhen") {
        return function (...args) {
            if (rule.changes(this, args))
                bumpEngineMutationClock();
            return method.apply(this, args);
        };
    }
    return function (...args) {
        const before = rule.signature(this);
        const result = method.apply(this, args);
        if (result instanceof Promise)
            throw new Error("Signature-checked ledger methods must be synchronous");
        if (rule.signature(this) !== before)
            bumpEngineMutationClock();
        return result;
    };
}
function fieldOf(ledger, name) {
    return ledger[name];
}
function collectionSizes(ledger) {
    const sizes = [];
    for (const value of Object.values(ledger)) {
        if (Array.isArray(value))
            sizes.push(value.length);
        else if (value instanceof Set || value instanceof Map)
            sizes.push(value.size);
    }
    return sizes.join(",");
}
function skippedTurnEnds(ledger, name) {
    return fieldOf(ledger, name).filter((entry) => entry.skipsCurrentOpponentTurnEnd === true).length;
}
