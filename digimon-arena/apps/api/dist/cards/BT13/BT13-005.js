import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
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
registerIrCard("BT13-005", compiled);
