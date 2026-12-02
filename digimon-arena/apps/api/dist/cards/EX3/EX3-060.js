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
            trigger: "AllTurns",
            actions: [
                {
                    kind: "Aura",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    effect: {
                        kind: "restriction",
                        restriction: "attack",
                    },
                    while: {
                        kind: "selfHasNoDigivolutionCards",
                    },
                },
                {
                    kind: "Aura",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    effect: {
                        kind: "restriction",
                        restriction: "block",
                    },
                    while: {
                        kind: "selfHasNoDigivolutionCards",
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX3-060", compiled);
