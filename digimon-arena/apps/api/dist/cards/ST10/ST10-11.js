import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            levels: [3],
                        },
                        count: 1,
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST10-11", compiled);
