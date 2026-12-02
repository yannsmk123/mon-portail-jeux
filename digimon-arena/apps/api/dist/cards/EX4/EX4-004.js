import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: {
                        kind: "not",
                        condition: { kind: "triggerRemovalCause", removalCause: "byBattle" },
                        raw: "deleted outside of a battle",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX4-004", compiled);
