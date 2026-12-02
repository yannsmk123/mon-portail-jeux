import { registerIrCard } from "../../engine/effects/interpreter.js";
const playEffects = ["OnPlay", "WhenDigivolving"].map((trigger) => ({
    trigger,
    actions: [
        {
            effectTextPart: "[On Play] [When Digivolving] Trash the top 2 cards of your deck.",
            kind: "TrashTopDeck",
            controller: "mine",
            amount: 2,
        },
        {
            effectTextPart: "Then, this Digimon gains ＜Blocker＞until the end of your opponent's turn.",
            kind: "GainKeyword",
            target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
            keyword: { keyword: "Blocker", raw: "＜Blocker＞" },
            duration: "untilOpponentTurnEnd",
        },
    ],
}));
const compiled = {
    effects: [
        ...playEffects,
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onDiscardLibrary",
                    sourceFilter: { controller: "mine" },
                    actions: [
                        {
                            kind: "Delete",
                            target: {
                                filter: { controller: "opponent", kind: ["Digimon"], levelComparison: { op: "lte", value: 5 } },
                                count: 1,
                            },
                        },
                    ],
                    raw: "when effects trash cards from your deck",
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT19-071", compiled);
