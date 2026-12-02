import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            digivolutionCards: "none",
                            controller: "opponent",
                            kind: ["Digimon"],
                            levelComparison: {
                                op: "lte",
                                value: 4,
                            },
                        },
                        count: 1,
                    },
                    to: "hand",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-014", compiled);
