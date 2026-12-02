import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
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
                                nameOrTrait: [
                                    {
                                        tokens: ["Chuumon"],
                                        match: "nameExact",
                                    },
                                ],
                            },
                            count: 1,
                            to: "play",
                            optional: true,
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
registerIrCard("BT3-063", compiled);
