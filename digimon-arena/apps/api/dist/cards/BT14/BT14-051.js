import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "EndOfOpponentsTurn",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 5,
                    add: [
                        {
                            filter: {
                                controllerDefault: "mine",
                                kind: ["Digimon"],
                                colors: ["Green"],
                            },
                            count: 2,
                            to: "hand",
                        },
                    ],
                    rest: "deckBottom",
                    cost: {
                        kind: "suspend",
                        target: {
                            filter: {
                                controller: "mine",
                                kind: ["Digimon"],
                            },
                            count: 1,
                        },
                        raw: "By suspending 1 of your Digimon",
                    },
                    optional: true,
                    abortOnDecline: true,
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-051", compiled);
