import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Piercing",
                    raw: "＜Piercing＞",
                },
            ],
        },
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "DeDigivolve",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 2,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-018", compiled);
