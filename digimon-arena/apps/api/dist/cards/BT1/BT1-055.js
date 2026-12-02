import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 1 },
                    amount: -3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-055", compiled);
export default compiled;
