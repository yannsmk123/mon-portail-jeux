import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "SecurityManipulation",
                    op: "placeAsSecurity",
                    controller: "mine",
                    toTop: true,
                    faceUp: false,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-040", compiled);
