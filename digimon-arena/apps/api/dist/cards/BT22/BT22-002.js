import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onDeletionOf",
                    sourceFilter: {
                        controller: "mine",
                        excludeSelf: true,
                        or: [
                            {
                                isToken: true,
                            },
                            {
                                kind: ["Digimon"],
                                nameOrTrait: [
                                    {
                                        tokens: ["Puppet"],
                                        match: "trait",
                                    },
                                ],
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
registerIrCard("BT22-002", compiled);
