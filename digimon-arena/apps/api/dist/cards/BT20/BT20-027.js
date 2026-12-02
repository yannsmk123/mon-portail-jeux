import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        { trigger: "Static", actions: [], keywords: [{ keyword: "Piercing", raw: "＜Piercing＞" }] },
        ...["OnPlay", "WhenDigivolving"].map((trigger) => ({
            trigger,
            actions: [
                {
                    effectTextPart: "[On Play] [When Digivolving] Trash any 3 digivolution cards of 1 of your opponent's Digimon.",
                    kind: "TrashDigivolution",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 3,
                    choose: true,
                },
                {
                    effectTextPart: "Then, delete 1 of their Digimon with no digivolution cards.",
                    kind: "Delete",
                    target: {
                        filter: { controller: "opponent", kind: ["Digimon"], digivolutionCards: "none" },
                        count: 1,
                    },
                },
            ],
        })),
        {
            trigger: "AllTurns",
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenSecurityRemoved",
                    sourceFilter: { controller: "opponent" },
                    raw: "When your opponent's security stack is removed from",
                    actions: [
                        {
                            kind: "Unsuspend",
                            optional: true,
                            target: {
                                filter: {
                                    controller: "mine",
                                    kind: ["Digimon"],
                                    nameOrTrait: [{ tokens: ["Dracomon", "Examon"], match: "text" }],
                                },
                                count: 1,
                            },
                        },
                    ],
                },
            ],
        },
        {
            trigger: "AllTurns",
            isInherited: true,
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldLeavePlay",
                    mode: "prevent",
                    optional: true,
                    affectsAll: true,
                    leaveCause: "otherThanBattle",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [{ tokens: ["Dracomon", "Examon"], match: "text" }],
                        },
                        count: "all",
                    },
                    cost: { kind: "suspend", target: { isSelf: true, filter: { isSelfRef: true }, count: 1 } },
                    raw: "By suspending this Digimon, all of your [Dracomon]/[Examon]-text Digimon don't leave.",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [{ namesExact: ["Wingdramon", "Groundramon"], cost: 3, isAlternate: true }],
};
registerIrCard("BT20-027", compiled);
