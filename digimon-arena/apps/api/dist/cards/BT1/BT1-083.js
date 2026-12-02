import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        { trigger: "Static", actions: [], keywords: [{ keyword: "Piercing", raw: "＜Piercing＞" }] },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    amount: 4000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-083", compiled);
export default compiled;
