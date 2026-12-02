import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 5,
                    add: [
                        {
                            filter: {
                                controllerDefault: "mine",
                                kind: ["Tamer"],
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
registerIrCard("P-042", compiled);
