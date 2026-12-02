import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: {
                        kind: "selfLevelIs",
                        value: 7,
                        raw: "this Digimon is level 7",
                    },
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-005", compiled);
