import { createHash } from "node:crypto";
export function buildDeckCompositionSignature({ compositionKey }) {
    return createHash("sha256").update(compositionKey).digest("hex");
}
