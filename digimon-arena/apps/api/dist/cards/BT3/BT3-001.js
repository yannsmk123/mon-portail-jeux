import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            dp: {
                                op: "lte",
                                value: 1000,
                            },
                        },
                        count: 1,
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-001", compiled);
