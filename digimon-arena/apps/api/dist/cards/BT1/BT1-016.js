import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [{ keyword: "Jamming", raw: "＜Jamming＞" }],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-016", compiled);
export default compiled;
