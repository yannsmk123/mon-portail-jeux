import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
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
                                    tokens: ["ADVENTURE"],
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
registerIrCard("ST21-01", compiled);
