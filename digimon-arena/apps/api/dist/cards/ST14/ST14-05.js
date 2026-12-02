import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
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
            trigger: "OnPlay",
            actions: [
                {
                    kind: "TrashTopDeck",
                    controller: "mine",
                    amount: 2,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST14-05", compiled);
