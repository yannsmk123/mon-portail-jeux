import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            isInherited: true,
            actions: [
                {
                    kind: "ModifyDP",
                    amount: 2000,
                    duration: "permanent",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-015", compiled);
export default compiled;
