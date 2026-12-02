import { registerIrCard } from "../../engine/effects/interpreter.js";
const paidDeleteActions = [
    {
        effectTextPart: "Then, by placing 3 [Bagra Army] trait Digimon cards from your trash as this Digimon's top digivolution cards, delete 1 of their Digimon or Tamers with cards under it.",
        kind: "PlaceUnder",
        target: {
            filter: {
                zone: "trash",
                controller: "mine",
                kind: ["Digimon"],
                nameOrTrait: [{ tokens: ["Bagra Army"], match: "trait" }],
            },
            count: 3,
            from: ["trash"],
        },
        position: "top",
        optional: true,
        abortOnDecline: true,
    },
    {
        kind: "Delete",
        target: {
            filter: {
                controller: "opponent",
                kind: ["Digimon", "Tamer"],
                hasDigivolutionCards: true,
            },
            count: 1,
        },
    },
];
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    effectTextPart: "[On Play] [When Digivolving] Choose 1 card in your opponent's hand without looking and place it as any of their Digimon's bottom digivolution card or under any of their Tamers.",
                    kind: "PlaceUnder",
                    blind: true,
                    target: {
                        filter: {
                            isOpponentHand: true,
                            controller: "opponent",
                            zone: "hand",
                        },
                        count: 1,
                        from: ["hand"],
                    },
                    underFilter: { controller: "opponent", kind: ["Digimon", "Tamer"] },
                    position: "bottom",
                },
                ...paidDeleteActions,
            ],
        },
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    effectTextPart: "[On Play] [When Digivolving] Choose 1 card in your opponent's hand without looking and place it as any of their Digimon's bottom digivolution card or under any of their Tamers.",
                    kind: "PlaceUnder",
                    blind: true,
                    target: {
                        filter: {
                            isOpponentHand: true,
                            controller: "opponent",
                            zone: "hand",
                        },
                        count: 1,
                        from: ["hand"],
                    },
                    underFilter: { controller: "opponent", kind: ["Digimon", "Tamer"] },
                    position: "bottom",
                },
                ...paidDeleteActions,
            ],
        },
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "GrantStatic",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    grant: "effects",
                    copyTrigger: "AllTurns",
                    filter: {
                        kind: ["Digimon"],
                        levels: [6],
                        nameOrTrait: [{ tokens: ["Bagra Army"], match: "trait" }],
                    },
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digiXrosRequirement: [
        {
            materials: [
                {
                    names: ["Bagramon"],
                },
                {
                    names: ["DarkKnightmon"],
                },
            ],
            count: 3,
            costReduction: 3,
        },
    ],
};
registerIrCard("EX10-059", compiled);
export { compiled };
