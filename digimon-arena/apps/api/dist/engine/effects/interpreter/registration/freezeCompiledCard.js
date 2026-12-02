export function freezeCompiledCard({ compiled }) {
    const visited = new WeakSet();
    freezeValue(compiled);
    return compiled;
    function freezeValue(value) {
        if (value === null || typeof value !== "object" || visited.has(value)) {
            return;
        }
        visited.add(value);
        for (const child of Object.values(value)) {
            freezeValue(child);
        }
        Object.freeze(value);
    }
}
