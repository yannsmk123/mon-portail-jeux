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
            trigger: "OnPlay",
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
                },
            ],
        },
        {
            trigger: "WhenDigivolving",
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
                },
            ],
        },
        {
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "Retaliation",
                    raw: "＜Retaliation＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            names: ["Koichi Kimura"],
            cost: 3,
            isAlternate: true,
        },
        {
            names: ["Loweemon"],
            cost: 1,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT18-077", compiled);
