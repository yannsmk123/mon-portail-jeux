import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "youHave",
                        filter: {
                            zone: "battleArea",
                            controllerDefault: "mine",
                            kind: ["Tamer"],
                            colors: ["Yellow"],
                        },
                        count: 3,
                        raw: "you have 3 or more yellow Tamers in play",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-033", compiled);
