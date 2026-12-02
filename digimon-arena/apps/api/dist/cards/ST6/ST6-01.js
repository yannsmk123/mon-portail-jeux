import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            isInherited: true,
            actions: [{ kind: "TrashTopDeck", controller: "mine", amount: 2 }],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST6-01", compiled);
