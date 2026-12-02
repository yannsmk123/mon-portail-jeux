import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            controller: "any",
                            kind: ["Digimon"],
                            levels: [3],
                        },
                        count: "all",
                    },
                    to: "hand",
                },
            ],
        },
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            controller: "any",
                            kind: ["Digimon"],
                            levels: [3],
                        },
                        count: "all",
                    },
                    to: "hand",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-027", compiled);
