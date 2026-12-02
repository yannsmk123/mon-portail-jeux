import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 4,
                    add: [
                        {
                            filter: {
                                controllerDefault: "mine",
                                multicolor: true,
                                colors: ["Red"],
                            },
                            count: 1,
                            to: "hand",
                        },
                    ],
                    rest: "deckBottom",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-009", compiled);
