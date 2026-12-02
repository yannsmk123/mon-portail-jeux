import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "Piercing",
                    raw: "＜Piercing＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST18-07", compiled);
