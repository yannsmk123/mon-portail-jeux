import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
                            zone: "battleArea",
                            controllerDefault: "mine",
                            kind: ["Tamer"],
                            colors: ["Red"],
                        },
                        raw: "you have a red Tamer in play",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-001", compiled);
