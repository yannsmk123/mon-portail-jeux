import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [
                                {
                                    tokens: ["Piranimon"],
                                    match: "name",
                                },
                            ],
                        },
                        count: 1,
                    },
                    fromOwnDigivolutionStack: true,
                    payCost: false,
                    optional: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT9-030", compiled);
