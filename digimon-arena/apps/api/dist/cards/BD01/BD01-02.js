import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "DeletionMaxDpModifier",
                    amount: 1000,
                    scope: "self",
                    duration: "permanent",
                    condition: {
                        kind: "selfHasTrait",
                        filter: { nameOrTrait: [{ tokens: ["ALYSION"], match: "trait" }] },
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BD01-02", compiled);
