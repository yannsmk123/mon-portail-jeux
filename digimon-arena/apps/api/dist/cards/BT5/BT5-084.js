import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "PlayToken",
                    tokens: ["Diaboromon"],
                    count: 1,
                    payCost: false,
                    optional: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-084", compiled);
