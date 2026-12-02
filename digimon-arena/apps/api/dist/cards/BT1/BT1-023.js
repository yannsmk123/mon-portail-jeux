import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: { controller: "opponent", kind: ["Digimon"], keywords: ["Blocker"] },
                        count: 1,
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-023", compiled);
export default compiled;
