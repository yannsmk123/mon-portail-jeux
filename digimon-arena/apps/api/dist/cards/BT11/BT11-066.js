import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [{ keyword: "Reboot", raw: "＜Reboot＞" }],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-066", compiled);
