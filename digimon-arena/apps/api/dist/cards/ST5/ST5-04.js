import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "EndOfOpponentsTurn",
            isInherited: true,
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: { kind: "opponentDidNotAttackWithDigimonThisTurn" },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST5-04", compiled);
