import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OpponentsTurn",
            actions: [
                {
                    kind: "Aura",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    effect: {
                        kind: "modifyDP",
                        amount: 1000,
                    },
                    while: {
                        kind: "selfHasKeyword",
                        keyword: "Blocker",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT9-005", compiled);
