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
            trigger: "AllTurns",
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDigivolutionTrashed",
                    sourceFilter: {
                        controller: "opponent",
                        kind: ["Digimon"],
                    },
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
                            restriction: "beDeletedInBattle",
                            duration: "untilOpponentTurnEnd",
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-028", compiled);
