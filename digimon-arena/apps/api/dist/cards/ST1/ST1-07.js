import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [{ keyword: "SecurityAttack", amount: 1, raw: "＜Security Attack +1＞" }],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST1-07", compiled);
