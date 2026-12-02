import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: -4000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-042", compiled);
