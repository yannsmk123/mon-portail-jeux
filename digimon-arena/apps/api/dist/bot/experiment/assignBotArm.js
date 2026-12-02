import { createHash } from "node:crypto";
const BUCKETS = 100;
export function assignBotArm({ experiment, matchId }) {
    const digest = createHash("sha256").update(`${experiment.id}\u0000${matchId}`).digest();
    const bucket = Math.floor((digest.readUInt32BE(0) / 2 ** 32) * BUCKETS);
    let threshold = 0;
    for (const entry of experiment.arms) {
        threshold += entry.weight;
        if (bucket < threshold) {
            return entry.arm;
        }
    }
    throw new Error(`Bot experiment ${experiment.id} weights do not cover bucket ${bucket}`);
}
