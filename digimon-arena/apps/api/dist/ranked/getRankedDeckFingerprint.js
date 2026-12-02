import { createHash } from "node:crypto";
export function getRankedDeckFingerprint({ mainDeck, eggDeck }) {
    return createHash("sha256")
        .update(JSON.stringify([[...mainDeck].sort(), [...eggDeck].sort()]))
        .digest("hex");
}
