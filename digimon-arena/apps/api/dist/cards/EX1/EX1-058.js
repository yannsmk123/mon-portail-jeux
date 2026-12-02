import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            zone: "trash",
                            controller: "mine",
                            kind: ["Digimon"],
                            colors: ["Purple"],
                            levelComparison: {
                                op: "lte",
                                value: 4,
                            },
                        },
                        count: 1,
                    },
                    to: "hand",
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX1-058", compiled);
