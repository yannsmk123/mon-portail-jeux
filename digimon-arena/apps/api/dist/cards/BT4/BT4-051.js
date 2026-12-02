import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 3,
                    add: [
                        {
                            filter: {
                                controllerDefault: "mine",
                                kind: ["Digimon"],
                                keywords: ["DigiBurst"],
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
registerIrCard("BT4-051", compiled);
