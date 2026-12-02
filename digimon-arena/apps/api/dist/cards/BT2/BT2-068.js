import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "TrashTopDeck",
                    controller: "mine",
                    amount: 3,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-068", compiled);
