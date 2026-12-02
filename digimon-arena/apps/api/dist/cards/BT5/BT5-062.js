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
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Restrict",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    restriction: "attack",
                    duration: "permanent",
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
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-062", compiled);
