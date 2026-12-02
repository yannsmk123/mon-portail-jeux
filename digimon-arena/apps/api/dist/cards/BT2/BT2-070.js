import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-070", compiled);
