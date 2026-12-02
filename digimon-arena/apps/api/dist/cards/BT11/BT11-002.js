import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
                            colors: ["Blue"],
                        },
                        raw: "you have a blue Tamer in play",
                    },
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-002", compiled);
