export function createReplayMainActionSource(input) {
    return () => {
        const entry = input.prefix[input.cursor()];
        if (entry?.seat !== input.seat || entry.kind !== "main")
            return undefined;
        if (!input.enabled) {
            input.onEnumeration();
            return undefined;
        }
        if (entry.mainActions === undefined)
            throw new Error("Missing exact-prefix main action catalog");
        input.onReuse();
        return structuredClone(entry.mainActions);
    };
}
