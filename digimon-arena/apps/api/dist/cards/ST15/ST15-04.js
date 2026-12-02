import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 1,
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
                    rest: "trash",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST15-04", compiled);
