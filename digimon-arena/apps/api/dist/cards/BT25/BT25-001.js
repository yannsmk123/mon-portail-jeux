import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "selfHasTrait",
                        filter: {
                            nameOrTrait: [
                                {
                                    tokens: ["TS"],
                                    match: "trait",
                                },
                            ],
                        },
                        raw: "this Digimon has the [TS] trait",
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
registerIrCard("BT25-001", compiled);
