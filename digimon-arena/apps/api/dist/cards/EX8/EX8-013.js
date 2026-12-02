import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "SecurityAttack",
                    amount: 1,
                    raw: "＜Security Attack +1＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            level: 4,
            traits: ["NSo"],
            cost: 3,
            isAlternate: true,
        },
    ],
};
registerIrCard("EX8-013", compiled);
