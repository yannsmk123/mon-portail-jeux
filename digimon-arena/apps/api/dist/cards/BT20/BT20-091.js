import { registerIrCard } from "../../engine/effects/interpreter.js";
const royalKnight = {
    controllerDefault: "mine",
    kind: ["Digimon"],
    zone: "battleArea",
    nameOrTrait: [{ tokens: ["Royal Knight"], match: "trait" }],
};
const royalKnightOnYourTurn = {
    kind: "allOf",
    conditions: [{ kind: "isYourTurn" }, { kind: "triggerSubjectMatchesFilter", filter: royalKnight }],
};
const paidDrawAndMemory = [
    {
        kind: "Draw",
        controller: "mine",
        amount: 1,
        condition: royalKnightOnYourTurn,
        cost: {
            kind: "suspend",
            optional: true,
            target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
            raw: "by suspending this Tamer",
        },
        abortOnDecline: true,
    },
    { kind: "GainMemory", amount: 1, condition: { kind: "ifThisEffectActed" } },
];
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenPlayed",
                    turnScope: "yourTurn",
                    sourceFilter: royalKnight,
                    actions: paidDrawAndMemory,
                },
                {
                    kind: "SubTrigger",
                    event: "whenOneOfYoursDigivolves",
                    turnScope: "yourTurn",
                    sourceFilter: royalKnight,
                    actions: paidDrawAndMemory,
                },
            ],
        },
        {
            trigger: "OpponentsTurn",
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldLeavePlay",
                    mode: "instead",
                    sourceFilter: royalKnight,
                    actions: [
                        {
                            kind: "PlayWithoutCost",
                            target: {
                                filter: {
                                    controller: "mine",
                                    kind: ["Digimon"],
                                    nameOrTrait: [{ tokens: ["Omekamon"], match: "nameExact" }],
                                },
                                count: 1,
                            },
                            from: ["hand"],
                            payCost: false,
                            optional: true,
                        },
                    ],
                },
            ],
        },
        {
            trigger: "Security",
            isSecurity: true,
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    from: ["security"],
                    payCost: false,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-091", compiled);
