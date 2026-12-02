import { registerIrCard } from "../../engine/effects/interpreter.js";
const blockedBoost = {
    kind: "ModifyDP",
    amount: 2000,
    duration: "forTheTurn",
    effectSourceBound: true,
    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
};
export const compiled = {
    effects: [
        {
            trigger: "WhenBlocked",
            isInherited: true,
            condition: { kind: "isYourTurn" },
            actions: [blockedBoost],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-012", compiled);
export default compiled;
