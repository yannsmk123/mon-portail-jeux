import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Evade",
                    raw: "＜Evade＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-025", compiled);
