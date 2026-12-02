import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "Reboot",
                    raw: "＜Reboot＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-055", compiled);
