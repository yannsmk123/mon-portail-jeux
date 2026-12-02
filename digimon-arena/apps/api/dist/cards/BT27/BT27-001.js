import { registerIrCard } from "#api/engine/effects/interpreter";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            isInherited: true,
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenSuspended",
                    sourceFilter: {
                        controller: "mine",
                        kind: ["Digimon"],
                        nameOrTrait: [{ tokens: ["Huckmon"], match: "text" }],
                    },
                    actions: [{ kind: "Draw", controller: "mine", amount: 1 }],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT27-001", compiled);
