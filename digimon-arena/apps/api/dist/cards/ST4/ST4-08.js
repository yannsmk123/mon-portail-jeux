import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Blocker",
                    raw: "＜Blocker＞",
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "GainMemory",
                    amount: -2,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST4-08", compiled);
