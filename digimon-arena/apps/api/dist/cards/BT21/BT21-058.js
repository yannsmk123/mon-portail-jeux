import { registerIrCard } from "../../engine/effects/interpreter.js";
const cardId = "BT21-058";
const revealAndPlaceVemmon = [
    {
        effectTextPart: "[On Play] [When Digivolving] Reveal the top 3 cards of your deck. Add 1 card with [Vemmon] in its text among them to the hand. trash the rest.",
        kind: "RevealAdd",
        revealCount: 3,
        add: [
            {
                filter: {
                    controllerDefault: "mine",
                    nameOrTrait: [{ tokens: ["Vemmon"], match: "text" }],
                },
                count: 1,
                to: "hand",
            },
        ],
        rest: "trash",
    },
    {
        effectTextPart: "Then, you may place up to 2 [Vemmon] from your trash as 1 of your Digimon's bottom digivolution cards.",
        kind: "PlaceUnder",
        target: {
            filter: {
                zone: "trash",
                controller: "mine",
                nameOrTrait: [{ tokens: ["Vemmon"], match: "nameExact" }],
            },
            count: 2,
            upTo: true,
            from: ["trash"],
        },
        underFilter: { controller: "mine", kind: ["Digimon"] },
        position: "bottom",
        optional: true,
    },
];
export const compiled = {
    effects: [
        { trigger: "OnPlay", actions: revealAndPlaceVemmon },
        { trigger: "WhenDigivolving", actions: revealAndPlaceVemmon },
        {
            trigger: "AllTurns",
            isInherited: true,
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onDigivolutionCardReturnToDeckBottom",
                    raw: "When any [Vemmon] are returned to the bottom of the deck from this Digimon's digivolution cards",
                    sourceFilter: { nameOrTrait: [{ tokens: ["Vemmon"], match: "nameExact" }] },
                    actions: [
                        {
                            kind: "Delete",
                            target: {
                                filter: { controller: "opponent", kind: ["Digimon"], playCostLte: 4 },
                                count: 1,
                            },
                        },
                    ],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard(cardId, compiled);
