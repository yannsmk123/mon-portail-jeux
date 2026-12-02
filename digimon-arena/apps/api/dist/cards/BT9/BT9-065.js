import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon", "Tamer"],
                            playCostLte: 3,
                        },
                        count: 1,
                    },
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon", "Tamer"],
                            playCostLte: 3,
                        },
                        count: 1,
                    },
                    condition: {
                        kind: "selfHasTrait",
                        filter: {
                            nameOrTrait: [
                                {
                                    tokens: ["Machine", "Dragonkin"],
                                    match: "trait",
                                },
                            ],
                        },
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT9-065", compiled);
