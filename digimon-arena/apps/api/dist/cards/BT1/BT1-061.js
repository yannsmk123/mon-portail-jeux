import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 2, forceSelection: true },
                    amount: -3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-061", compiled);
export default compiled;
