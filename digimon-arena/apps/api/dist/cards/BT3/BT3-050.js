import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDeletesInBattle",
                    sourceFilter: {
                        isSelfRef: true,
                    },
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
registerIrCard("BT3-050", compiled);
