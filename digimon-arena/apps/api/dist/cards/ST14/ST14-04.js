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
                    restriction: "attackPlayers",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST14-04", compiled);
