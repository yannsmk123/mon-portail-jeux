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
                            kind: "SecurityManipulation",
                            op: "trashTop",
                            controller: "opponent",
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
registerIrCard("ST4-11", compiled);
