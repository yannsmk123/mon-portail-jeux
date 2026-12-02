import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenEffectSuspends",
                    actions: [
                        {
                            kind: "Suspend",
                            target: {
                                filter: {
                                    controller: "opponent",
                                    kind: ["Digimon"],
                                    suspended: false,
                                },
                                count: 1,
                            },
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX3-038", compiled);
