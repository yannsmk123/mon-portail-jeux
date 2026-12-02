import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Suspend",
                    target: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 1, allowUnaffectableChoice: true },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-070", compiled);
export default compiled;
