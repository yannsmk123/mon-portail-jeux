import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        { trigger: "Static", actions: [], keywords: [{ keyword: "Retaliation", raw: "＜Retaliation＞" }] },
        {
            trigger: "OnDeletion",
            actions: [
                {
                    effectTextPart: "[On Deletion] ＜Draw 1＞. (Draw 1 card from your deck.)",
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                },
                {
                    effectTextPart: "Then, trash 1 card in your hand.",
                    kind: "Trash",
                    target: { filter: { controller: "mine", zone: "hand" }, count: 1 },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-079", compiled);
