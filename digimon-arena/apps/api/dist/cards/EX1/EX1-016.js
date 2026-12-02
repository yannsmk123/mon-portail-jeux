import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "GrantCanAttackUnsuspended",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    duration: "permanent",
                    noDigivolutionCards: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX1-016", compiled);
