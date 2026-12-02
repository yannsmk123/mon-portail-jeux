import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [],
            keywords: [
                {
                    keyword: "Blitz",
                    raw: "＜Blitz＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT6-014", compiled);
