import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "EndOfYourTurn",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            zone: "trash",
                            controller: "mine",
                            kind: ["Option"],
                            nameOrTrait: [
                                {
                                    tokens: ["Plug-In"],
                                    match: "name",
                                },
                            ],
                        },
                        count: 1,
                    },
                    to: "hand",
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT19-003", compiled);
