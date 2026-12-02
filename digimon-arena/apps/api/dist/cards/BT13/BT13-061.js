import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Blocker",
                    raw: "＜Blocker＞",
                },
            ],
        },
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 3,
                    add: [
                        {
                            filter: {
                                controllerDefault: "mine",
                                colors: ["Black"],
                            },
                            count: 1,
                            to: "hand",
                        },
                    ],
                    rest: "deckBottomAnyOrder",
                    condition: {
                        kind: "isOpponentsTurn",
                        raw: "it's your opponent's turn",
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT13-061", compiled);
