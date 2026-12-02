import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "GainKeyword",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [
                                {
                                    tokens: ["Ghost"],
                                    match: "trait",
                                },
                            ],
                        },
                        count: 1,
                    },
                    keyword: {
                        keyword: "Blocker",
                        raw: "＜Blocker＞",
                    },
                    duration: "untilOpponentTurnEnd",
                },
            ],
        },
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "GainKeyword",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [
                                {
                                    tokens: ["Ghost"],
                                    match: "trait",
                                },
                            ],
                        },
                        count: 1,
                    },
                    keyword: {
                        keyword: "Blocker",
                        raw: "＜Blocker＞",
                    },
                    duration: "untilOpponentTurnEnd",
                },
            ],
        },
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT23-061", compiled);
