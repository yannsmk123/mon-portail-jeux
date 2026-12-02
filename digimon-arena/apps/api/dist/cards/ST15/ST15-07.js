import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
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
registerIrCard("ST15-07", compiled);
