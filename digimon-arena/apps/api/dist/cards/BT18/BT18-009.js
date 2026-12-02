import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "RestrictMemoryGain",
                    seat: "opponent",
                    exceptTamerEffects: true,
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT18-009", compiled);
