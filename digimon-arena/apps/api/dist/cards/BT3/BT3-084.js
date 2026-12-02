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
                                kind: ["Option"],
                            },
                            count: 1,
                            to: "hand",
                        },
                    ],
                    rest: "trash",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-084", compiled);
