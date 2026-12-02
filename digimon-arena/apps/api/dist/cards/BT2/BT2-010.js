import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: {
                        kind: "isYourTurn",
                        raw: "it's your turn",
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-010", compiled);
