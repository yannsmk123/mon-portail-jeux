import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "isOpponentsTurn",
                        raw: "it's your opponent's turn",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX5-005", compiled);
