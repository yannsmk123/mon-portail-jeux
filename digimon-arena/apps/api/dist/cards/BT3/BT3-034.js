import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "SecurityManipulation",
                    op: "lookAndMayAddToHand",
                    controller: "mine",
                    ifAddedToHand: [
                        {
                            kind: "Draw",
                            controller: "mine",
                            amount: 1,
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-034", compiled);
