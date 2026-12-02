import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Delete",
                    target: { filter: { controller: "opponent", kind: ["Digimon"], dp: { op: "lte", value: 5000 } }, count: 1 },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST7-07", compiled);
