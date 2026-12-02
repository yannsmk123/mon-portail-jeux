import { createHash, randomBytes } from "node:crypto";
export function getRoomRandomness({ seed }) {
    const generatedSeed = randomBytes(4).readUInt32BE(0);
    const testSeed = process.env.NODE_ENV === "test" ? seed : undefined;
    return {
        seed: testSeed ?? generatedSeed,
        randomKey: testSeed === undefined
            ? randomBytes(32).toString("hex")
            : createHash("sha256").update(`test-room:${testSeed}`).digest("hex"),
    };
}
