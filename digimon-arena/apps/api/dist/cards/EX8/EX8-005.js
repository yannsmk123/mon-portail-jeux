import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onDigivolutionCardsDiscardedBatch",
                    sourceFilter: { isSelfRef: true },
                    hostFilter: {
                        nameOrTrait: [{ tokens: ["Mineral", "Rock"], match: "trait" }],
                    },
                    actions: [
                        {
                            kind: "GainMemory",
                            amount: 1,
                        },
                    ],
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX8-005", compiled);
