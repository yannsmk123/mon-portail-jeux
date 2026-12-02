import { registerIrCard } from "#api/engine/effects/interpreter";
const compiled = {
    effects: [
        {
            trigger: "WhenLinking",
            isLinked: true,
            actions: [{ kind: "Draw", controller: "mine", amount: 1 }],
        },
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            level: 2,
            traits: ["Appmon"],
            cost: 0,
            isAlternate: true,
        },
    ],
    linkRequirement: [{ cost: 1, traits: ["Appmon"] }],
};
registerIrCard("P-190", compiled);
