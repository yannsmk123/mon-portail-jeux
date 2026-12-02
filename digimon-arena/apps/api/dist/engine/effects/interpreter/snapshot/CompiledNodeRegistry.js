import { createHash } from "node:crypto";
import { encodeRuntimeGraph } from "#api/engine/snapshot/encodeRuntimeGraph";
export class CompiledNodeRegistry {
    #roots = new Map();
    #nodes = new WeakMap();
    #materializers = new Map();
    #validated = new WeakMap();
    resetCard(cardId) {
        this.#roots.set(cardId, new Map());
        this.#materializers.delete(cardId);
    }
    setMaterializer({ cardId, materialize }) {
        this.#materializers.set(cardId, materialize);
    }
    registerRoot({ cardId, rootKey, root, index = false }) {
        const roots = this.#roots.get(cardId) ?? new Map();
        this.#roots.set(cardId, roots);
        const previous = roots.get(rootKey);
        if (previous?.root === root) {
            if (index && !previous.indexed) {
                this.indexRoot({ cardId, rootKey, entry: previous });
            }
            return;
        }
        const entry = { root, indexed: false };
        roots.set(rootKey, entry);
        if (index) {
            this.indexRoot({ cardId, rootKey, entry });
        }
    }
    describe(value) {
        const reference = this.#nodes.get(value);
        if (reference === undefined) {
            return undefined;
        }
        const entry = this.getRoot(reference);
        const fingerprint = entry.fingerprint ?? getFingerprint(entry.root);
        if (fingerprint !== reference.fingerprint) {
            throw new Error(`Compiled node belongs to a replaced IR root: ${reference.cardId}/${reference.rootKey}`);
        }
        return { ...reference, path: [...reference.path] };
    }
    beginDecode() {
        this.#validated = new WeakMap();
    }
    resolve(reference) {
        const entry = this.getRoot(reference);
        let fingerprint = this.#validated.get(entry);
        if (fingerprint === undefined) {
            fingerprint = getFingerprint(entry.root);
            this.#validated.set(entry, fingerprint);
        }
        if (fingerprint !== reference.fingerprint) {
            throw new Error(`Compiled node rules fingerprint mismatch: ${reference.cardId}/${reference.rootKey}`);
        }
        let value = entry.root;
        for (const key of reference.path) {
            if (value === null || typeof value !== "object" || !Object.hasOwn(value, key)) {
                throw new Error("Compiled node path does not exist");
            }
            const descriptor = Object.getOwnPropertyDescriptor(value, key);
            if (descriptor.get !== undefined || descriptor.set !== undefined) {
                throw new Error("Compiled node path contains an accessor");
            }
            value = descriptor.value;
        }
        if (value === null || typeof value !== "object") {
            throw new Error("Compiled node path does not identify an object");
        }
        return value;
    }
    getRoot(reference) {
        let entry = this.#roots.get(reference.cardId)?.get(reference.rootKey);
        if (entry === undefined) {
            this.#materializers.get(reference.cardId)?.(reference.rootKey);
            entry = this.#roots.get(reference.cardId)?.get(reference.rootKey);
        }
        if (entry === undefined) {
            throw new Error(`Compiled node root is not registered: ${reference.cardId}/${reference.rootKey}`);
        }
        return entry;
    }
    indexRoot({ cardId, rootKey, entry }) {
        const fingerprint = getFingerprint(entry.root);
        entry.fingerprint = fingerprint;
        entry.indexed = true;
        const seen = new Set();
        const visit = (value, path) => {
            if (value === null || typeof value !== "object" || seen.has(value)) {
                return;
            }
            seen.add(value);
            this.#nodes.set(value, { cardId, rootKey, fingerprint, path });
            for (const [key, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(value))) {
                if (Array.isArray(value) && key === "length") {
                    continue;
                }
                if (descriptor.get !== undefined || descriptor.set !== undefined) {
                    throw new Error("Compiled IR contains an accessor");
                }
                visit(descriptor.value, [...path, Array.isArray(value) ? Number(key) : key]);
            }
        };
        visit(entry.root, []);
    }
}
function getFingerprint(root) {
    return createHash("sha256")
        .update(JSON.stringify(encodeRuntimeGraph({ value: root })))
        .digest("hex");
}
