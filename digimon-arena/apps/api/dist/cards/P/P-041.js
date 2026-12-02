import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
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
registerIrCard("P-041", compiled);
