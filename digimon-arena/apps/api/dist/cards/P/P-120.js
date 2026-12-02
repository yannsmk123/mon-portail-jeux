import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Barrier",
                    raw: "＜Barrier＞",
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "ModifySecurityDP",
                    controller: "opponent",
                    amount: -2000,
                    duration: "permanent",
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("P-120", compiled);
