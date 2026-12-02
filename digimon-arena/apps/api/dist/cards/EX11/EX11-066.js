import { registerIrCard } from "../../engine/effects/interpreter.js";
const vemmonInText = [{ tokens: ["Vemmon"], match: "text" }];
const trashDrawGain = [
    {
        kind: "Draw",
        controller: "mine",
        amount: 1,
        cost: {
            kind: "trash",
            target: {
                filter: { zone: "hand", controller: "mine", nameOrTrait: vemmonInText },
                count: 1,
            },
            raw: "By trashing 1 card with [Vemmon] in its text from your hand",
        },
        optional: true,
        abortOnDecline: true,
    },
    { kind: "GainMemory", amount: 1 },
];
const revealForTriggeredDigimon = {
    kind: "RevealAdd",
    revealCount: 2,
    add: [
        {
            filter: {
                controllerDefault: "mine",
                nameOrTrait: [{ tokens: ["Vemmon"], match: "nameExact" }],
            },
            count: "all",
            to: "placeUnder",
            underFilter: { isTriggerSource: true },
        },
    ],
    rest: "trash",
    cost: {
        kind: "suspend",
        target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
        raw: "by suspending this Tamer",
    },
    optional: true,
    abortOnDecline: true,
};
export const compiled = {
    effects: [
        {
            trigger: "Rule",
            actions: [
                {
                    kind: "GrantStatic",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    grant: "name",
                    tokens: ["Zenith"],
                },
            ],
        },
        { trigger: "StartOfYourMainPhase", actions: trashDrawGain },
        { trigger: "OnPlay", actions: trashDrawGain },
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenPlayed",
                    sourceFilter: { controller: "mine", kind: ["Digimon"], nameOrTrait: vemmonInText },
                    actions: [revealForTriggeredDigimon],
                },
                {
                    kind: "SubTrigger",
                    event: "whenOneOfYoursDigivolves",
                    sourceFilter: { controller: "mine", kind: ["Digimon"], nameOrTrait: vemmonInText },
                    actions: [revealForTriggeredDigimon],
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
registerIrCard("EX11-066", compiled);
