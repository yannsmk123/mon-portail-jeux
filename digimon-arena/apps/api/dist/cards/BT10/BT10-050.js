import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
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
    digivolutionRequirement: [
        {
            names: ["Gammamon"],
            cost: 2,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT10-050", compiled);
