import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "GainKeyword",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    keyword: { keyword: "SecurityAttack", amount: 1 },
                    duration: "forTheTurn",
                    condition: { kind: "memoryAtLeast", value: 3, controller: "mine" },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-018", compiled);
export default compiled;
