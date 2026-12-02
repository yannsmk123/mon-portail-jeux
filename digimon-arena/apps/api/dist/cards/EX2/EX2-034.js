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
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            keywords: ["Blocker"],
                        },
                        count: "all",
                    },
                    amount: 2000,
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-034", compiled);
