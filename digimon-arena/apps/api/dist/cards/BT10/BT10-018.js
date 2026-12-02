import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            levels: [4],
                            nameOrTrait: [
                                {
                                    tokens: ["Blue Flare"],
                                    match: "trait",
                                },
                            ],
                        },
                        count: 1,
                    },
                    from: ["hand"],
                    payCost: false,
                    suspended: true,
                    optional: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT10-018", compiled);
