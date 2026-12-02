import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldDigivolve",
                    mode: "reduceCost",
                    amount: 2,
                    cost: {
                        kind: "suspend",
                        target: {
                            filter: {
                                controller: "mine",
                                kind: ["Digimon"],
                            },
                            count: 1,
                        },
                        optional: true,
                    },
                    raw: "＜Digisorption -2＞",
                },
            ],
            keywords: [
                {
                    keyword: "Digisorption",
                    amount: -2,
                    raw: "＜Digisorption -2＞",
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
                            kind: "RedirectAttack",
                            target: {
                                filter: {
                                    controller: "mine",
                                    suspended: true,
                                    kind: ["Digimon"],
                                },
                                count: 1,
                            },
                            optional: true,
                        },
                    ],
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT10-052", compiled);
