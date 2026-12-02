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
                                    tokens: ["Appmon"],
                                    match: "trait",
                                },
                            ],
                        },
                        raw: "this Digimon has the [Appmon] trait",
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
registerIrCard("BT23-001", compiled);
