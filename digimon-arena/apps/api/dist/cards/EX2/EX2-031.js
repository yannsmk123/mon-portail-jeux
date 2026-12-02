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
            trigger: "OnPlay",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 3000,
                    duration: "untilOpponentTurnEnd",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-031", compiled);
