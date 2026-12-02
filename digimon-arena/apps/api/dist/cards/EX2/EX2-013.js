import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: {
                        kind: "selfHasKeyword",
                        keyword: "Jamming",
                        raw: "this Digimon has ＜Jamming＞",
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
registerIrCard("EX2-013", compiled);
