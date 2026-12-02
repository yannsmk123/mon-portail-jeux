import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            zone: "trash",
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [
                                {
                                    tokens: ["Ghost"],
                                    match: "trait",
                                },
                            ],
                        },
                        count: 1,
                    },
                    to: "hand",
                    optional: true,
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-006", compiled);
