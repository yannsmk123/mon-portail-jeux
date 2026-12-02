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
                    event: "whenSuspended",
                    sourceFilter: {
                        controller: "mine",
                        kind: ["Digimon"],
                    },
                    actions: [
                        {
                            kind: "SecurityManipulation",
                            op: "trashTop",
                            controller: "opponent",
                            amount: 1,
                        },
                    ],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT13-071", compiled);
