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
                                keywords: ["Digisorption"],
                            },
                            count: "all",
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
registerIrCard("BT5-049", compiled);
