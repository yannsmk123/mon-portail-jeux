import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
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
    digivolutionRequirement: [
        {
            namesExact: ["Gammamon"],
            cost: 2,
            isAlternate: true,
        },
    ],
};
registerIrCard("RB1-012", compiled);
