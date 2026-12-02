import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenPlayed",
                    sourceFilter: {
                        controller: "mine",
                        kind: ["Digimon"],
                        nameOrTrait: [
                            {
                                tokens: ["Unidentified", "CS"],
                                match: "trait",
                            },
                        ],
                    },
                    actions: [
                        {
                            kind: "Draw",
                            controller: "mine",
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
registerIrCard("BT22-005", compiled);
