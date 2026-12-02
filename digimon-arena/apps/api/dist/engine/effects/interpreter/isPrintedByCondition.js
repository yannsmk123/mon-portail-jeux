export function isPrintedByCondition(cost) {
    return typeof cost === "object" && /^\s*by\b/i.test(cost.raw ?? "");
}
