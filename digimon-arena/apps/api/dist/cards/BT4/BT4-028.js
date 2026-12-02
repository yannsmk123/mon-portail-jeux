import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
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
                    fromTop: true,
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT4-028", compiled);
