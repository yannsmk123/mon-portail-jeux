import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "TrashTopDeck",
                    controller: "mine",
                    amount: 3,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            names: ["Gazimon"],
            cost: 0,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT9-070", compiled);
