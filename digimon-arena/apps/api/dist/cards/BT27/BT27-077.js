import { registerIrCard } from "#api/engine/effects/interpreter";
const playMakoto = [
    {
        kind: "PlayWithoutCost",
        target: {
            filter: { controller: "mine", kind: ["Tamer"], nameOrTrait: [{ tokens: ["Makoto Kuonji"], match: "name" }] },
            count: 1,
        },
        from: ["hand"],
        payCost: false,
        optional: true,
    },
];
const tamerLimit = { kind: "youHave", filter: { kind: ["Tamer"], countMax: 1 } };
export const compiled = {
    effects: [
        { trigger: "WhenDigivolving", condition: tamerLimit, actions: playMakoto },
        { trigger: "Security", isSecurity: true, condition: tamerLimit, actions: playMakoto },
        { trigger: "Static", isInherited: true, actions: [], keywords: [{ keyword: "Retaliation" }] },
    ],
    digivolutionRequirement: [{ level: 3, traits: ["Glowing Dawn"], cost: 2, isAlternate: true }],
    coverage: "full",
    residual: [],
};
registerIrCard("BT27-077", compiled);
