import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "EndOfAttack",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            playCostLte: 5,
                        },
                        count: 1,
                    },
                    condition: {
                        kind: "selfHasNameContaining",
                        names: ["Alphamon"],
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT9-062", compiled);
