import { registerIrCard } from "../../engine/effects/interpreter.js";
const self = { filter: { isSelfRef: true }, count: 1, isSelf: true };
const trashTwoBlue = {
    kind: "trash",
    target: { filter: { zone: "hand", controller: "mine", colors: ["Blue"] }, count: 2 },
    raw: "By trashing 2 blue cards in your hand",
};
const entranceActions = [
    {
        kind: "Unsuspend",
        target: { filter: { controller: "mine", kind: ["Digimon"], suspended: true }, count: 1 },
        cost: trashTwoBlue,
        optional: true,
        abortOnDecline: true,
    },
    {
        kind: "Unsuspend",
        target: {
            filter: {
                controller: "mine",
                kind: ["Tamer"],
                suspended: true,
                nameOrTrait: [{ tokens: ["Kiyoshiro Higashimitarai"], match: "name" }],
            },
            count: 1,
        },
    },
    {
        kind: "GainKeyword",
        target: self,
        keyword: { keyword: "Blocker", raw: "＜Blocker＞" },
        duration: "untilOpponentTurnEnd",
    },
];
export const compiled = {
    effects: [
        { trigger: "OnPlay", actions: entranceActions },
        { trigger: "WhenDigivolving", actions: entranceActions },
        {
            trigger: "AllTurns",
            isInherited: true,
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenTrashedFromHand",
                    raw: "when a card with Jellymon in its text is trashed from your hand",
                    sourceFilter: { nameOrTrait: [{ tokens: ["Jellymon"], match: "text" }] },
                    actions: [{ kind: "Unsuspend", target: self, optional: true }],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("LM-004", compiled);
