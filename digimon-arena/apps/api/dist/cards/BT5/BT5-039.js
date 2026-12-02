import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: -3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-039", compiled);
