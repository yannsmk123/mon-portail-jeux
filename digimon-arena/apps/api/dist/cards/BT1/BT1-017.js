import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "GainKeyword",
                    target: { filter: { controller: "mine", kind: ["Digimon"] }, count: 1 },
                    keyword: { keyword: "SecurityAttack", amount: 1 },
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-017", compiled);
export default compiled;
