import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Blocker",
                    raw: "＜Blocker＞",
                },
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
registerIrCard("BT2-065", compiled);
