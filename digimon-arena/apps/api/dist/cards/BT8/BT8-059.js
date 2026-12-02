import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "CannotIgnoreDigivolutionRequirements",
                    affects: "both",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-059", compiled);
