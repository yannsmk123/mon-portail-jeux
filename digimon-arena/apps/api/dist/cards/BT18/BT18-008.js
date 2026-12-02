import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
                            dp: {
                                op: "lte",
                                value: 2000,
                            },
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
registerIrCard("BT18-008", compiled);
