import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Blocker",
                    raw: "＜Blocker＞",
                },
            ],
        },
        {
            trigger: "OpponentsTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenOpponentAttacks",
                    actions: [
                        {
                            kind: "PlayWithoutCost",
                            target: {
                                filter: {
                                    controller: "mine",
                                    kind: ["Digimon"],
                                    levelComparison: {
                                        op: "lte",
                                        value: 4,
                                    },
                                },
                                count: 1,
                            },
                            fromOwnDigivolutionStack: true,
                            payCost: false,
                            optional: true,
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT13-027", compiled);
