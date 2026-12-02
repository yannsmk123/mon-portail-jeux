import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [{ kind: "RevealAdd", revealCount: 1, add: [], rest: "deckTopOrBottom" }],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT7-004", compiled);
