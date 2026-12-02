import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldBeDeleted",
                    mode: "instead",
                    leaveCause: "byBattle",
                    sourceFilter: {
                        isSelfRef: true,
                    },
                    actions: [
                        {
                            kind: "PlayWithoutCost",
                            target: {
                                filter: {
                                    controller: "mine",
                                    nameOrTrait: [
                                        {
                                            tokens: ["Leomon"],
                                            match: "nameExact",
                                        },
                                    ],
                                },
                                count: 1,
                            },
                            from: ["digivolutionCards"],
                            payCost: false,
                            optional: true,
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            names: ["Leomon"],
            cost: 0,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT9-050", compiled);
