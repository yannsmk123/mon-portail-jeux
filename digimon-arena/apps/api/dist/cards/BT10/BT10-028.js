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
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Unsuspend",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                },
            ],
        },
        {
            trigger: "OpponentsTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDeletesInBattle",
                    sourceFilter: {
                        isSelfRef: true,
                    },
                    actions: [
                        {
                            kind: "Unsuspend",
                            target: {
                                filter: {
                                    isSelfRef: true,
                                },
                                count: 1,
                                isSelf: true,
                            },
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
registerIrCard("BT10-028", compiled);
