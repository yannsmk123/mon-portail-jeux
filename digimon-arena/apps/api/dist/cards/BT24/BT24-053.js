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
            isLinked: true,
            actions: [],
            keywords: [
                {
                    keyword: "Blocker",
                    raw: "＜Blocker＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            level: 2,
            traits: ["Appmon"],
            cost: 0,
            isAlternate: true,
        },
    ],
    linkRequirement: [{ traits: ["Appmon"], cost: 1 }],
};
registerIrCard("BT24-053", compiled);
