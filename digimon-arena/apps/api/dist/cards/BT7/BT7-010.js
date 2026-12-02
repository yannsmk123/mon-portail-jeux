import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 2000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT7-010", compiled);
