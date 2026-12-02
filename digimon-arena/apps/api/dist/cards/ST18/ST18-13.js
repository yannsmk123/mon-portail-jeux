import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Fortitude",
                    raw: "＜Fortitude＞",
                },
            ],
        },
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            controller: "opponent",
                            suspended: true,
                            kind: ["Digimon"],
                        },
                        count: 1,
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
                            controller: "opponent",
                            suspended: true,
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    to: "hand",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST18-13", compiled);
