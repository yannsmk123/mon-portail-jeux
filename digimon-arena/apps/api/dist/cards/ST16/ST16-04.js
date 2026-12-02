import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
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
registerIrCard("ST16-04", compiled);
