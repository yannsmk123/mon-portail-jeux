import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OpponentsTurn",
            actions: [
                {
                    kind: "RestrictCostReduction",
                    seat: "opponent",
                    costType: "digivolve",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-021", compiled);
