import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Retaliation",
                    raw: "＜Retaliation＞",
                },
            ],
        },
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            levelComparison: {
                                op: "lte",
                                value: 4,
                            },
                        },
                        count: 1,
                    },
                    cost: {
                        kind: "trash",
                        target: {
                            filter: {
                                zone: "hand",
                                controller: "mine",
                            },
                            count: 1,
                        },
                        raw: "By trashing 1 card in your hand",
                    },
                    optional: true,
                    abortOnDecline: true,
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-062", compiled);
