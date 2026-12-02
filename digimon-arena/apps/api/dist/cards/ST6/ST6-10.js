import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: { zone: "trash", controller: "mine", kind: ["Digimon"], colors: ["Purple"] },
                        count: 1,
                    },
                    to: "hand",
                    optional: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST6-10", compiled);
