import { registerIrCard } from "../../engine/effects/interpreter.js";
const suspendCost = {
    kind: "suspend",
    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
};
const progress = {
    controller: "mine",
    kind: ["Digimon"],
    keywords: ["Progress"],
};
const reptileOrDragonkin = {
    controller: "mine",
    kind: ["Digimon"],
    nameOrTrait: [
        { match: "trait", tokens: ["Reptile"] },
        { match: "trait", tokens: ["Dragonkin"], orPrevious: true },
    ],
};
const reward = [
    {
        kind: "Draw",
        controller: "mine",
        amount: 1,
        cost: suspendCost,
        optional: true,
        abortOnDecline: true,
    },
    {
        kind: "ModifyDP",
        target: { filter: progress, count: 1 },
        amount: 3000,
        duration: "forTheTurn",
    },
];
export const compiled = {
    effects: [
        {
            trigger: "StartOfYourTurn",
            actions: [{ kind: "SetMemory", value: 3, condition: { kind: "memoryAtMost", value: 2 } }],
        },
        {
            trigger: "AllTurns",
            actions: [
                { kind: "SubTrigger", event: "whenPlayed", sourceFilter: reptileOrDragonkin, actions: reward },
                {
                    kind: "SubTrigger",
                    event: "whenOneOfYoursDigivolves",
                    sourceFilter: reptileOrDragonkin,
                    actions: reward,
                },
            ],
        },
        {
            trigger: "Security",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    payCost: false,
                },
            ],
            isSecurity: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX11-054", compiled);
