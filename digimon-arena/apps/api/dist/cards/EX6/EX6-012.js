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
                    keyword: "Jamming",
                    raw: "＜Jamming＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX6-012", compiled);
