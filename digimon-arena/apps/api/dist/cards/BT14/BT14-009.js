import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "RestrictPlay",
                    seat: "any",
                    filter: {
                        kind: ["Digimon"],
                    },
                    mode: "play",
                    byEffectOnly: true,
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-009", compiled);
