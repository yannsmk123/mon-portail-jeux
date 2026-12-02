import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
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
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX3-059", compiled);
