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
            trigger: "Static",
            actions: [],
            isInherited: true,
            keywords: [
                {
                    keyword: "Jamming",
                    raw: "＜Jamming＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            level: 2,
            traits: ["DS"],
            cost: 0,
            isAlternate: true,
        },
    ],
};
registerIrCard("EX8-017", compiled);
