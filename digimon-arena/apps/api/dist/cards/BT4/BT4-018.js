import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    amount: 3000,
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT4-018", compiled);
