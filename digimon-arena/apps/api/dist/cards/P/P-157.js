import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "youHave",
                        filter: {
                            controllerDefault: "mine",
                            kind: ["Tamer"],
                            colors: ["Black"],
                        },
                        raw: "you have a black Tamer",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("P-157", compiled);
