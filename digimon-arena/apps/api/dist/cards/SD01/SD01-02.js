import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
                                colors: ["Red"],
                                nameOrTrait: [{ tokens: ["ALYSION"], match: "trait" }],
                            },
                            count: 1,
                            to: "hand",
                        },
                    ],
                    rest: "deckBottom",
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    amount: 1000,
                    duration: "permanent",
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("SD01-02", compiled);
