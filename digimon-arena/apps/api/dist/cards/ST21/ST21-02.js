import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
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
    digivolutionRequirement: [
        {
            level: 2,
            traits: ["ADVENTURE"],
            cost: 0,
            isAlternate: true,
        },
    ],
};
registerIrCard("ST21-02", compiled);
