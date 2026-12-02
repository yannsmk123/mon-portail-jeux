import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "RestrictCostReduction",
                    seat: "any",
                    costType: "play",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-071", compiled);
