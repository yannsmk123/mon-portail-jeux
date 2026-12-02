import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    amount: 2000,
                    duration: "permanent",
                    condition: {
                        kind: "selfDigivolutionCountAtLeast",
                        value: 4,
                        raw: "this Digimon has 4 or more digivolution cards",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-001", compiled);
