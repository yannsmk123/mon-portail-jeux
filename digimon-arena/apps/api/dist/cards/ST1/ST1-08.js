import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { controller: "mine", kind: ["Digimon"] }, count: 1 },
                    amount: 3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST1-08", compiled);
