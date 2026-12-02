import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Decoy",
                    raw: "＜Decoy ([D-Brigade])＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX3-046", compiled);
