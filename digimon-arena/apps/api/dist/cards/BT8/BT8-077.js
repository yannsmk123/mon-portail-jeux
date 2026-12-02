import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Rush",
                    raw: "＜Rush＞",
                },
            ],
        },
        {
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "Retaliation",
                    raw: "＜Retaliation＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-077", compiled);
