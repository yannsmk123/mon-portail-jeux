import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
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
                        kind: "keyword",
                        keyword: {
                            keyword: "Piercing",
                            raw: "＜Piercing＞",
                        },
                    },
                    while: {
                        kind: "selfHasTrait",
                        filter: {
                            nameOrTrait: [{ tokens: ["Insectoid"], match: "trait" }],
                        },
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            names: ["Kuwagamon"],
            cost: 0,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT9-049", compiled);
