import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "TrashDigivolution",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 1,
                    fromTop: false,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("P-003", compiled);
