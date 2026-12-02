import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenEffectSuspends",
                    sourceFilter: {
                        controller: "mine",
                        kind: ["Digimon"],
                    },
                    actions: [
                        {
                            kind: "ModifyDP",
                            target: {
                                filter: {
                                    controller: "mine",
                                    kind: ["Digimon"],
                                },
                                count: 1,
                            },
                            amount: 2000,
                            duration: "forTheTurn",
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
registerIrCard("EX6-004", compiled);
