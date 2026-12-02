import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Draw",
                    amount: 1,
                    controller: "mine",
                },
                {
                    kind: "Draw",
                    amount: 1,
                    controller: "opponent",
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenEffectAddsToOpponentHand",
                    actions: [
                        {
                            kind: "GainMemory",
                            amount: 1,
                        },
                    ],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX4-015", compiled);
