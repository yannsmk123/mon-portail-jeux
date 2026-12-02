import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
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
                        amount: 2000,
                    },
                    while: {
                        kind: "zoneCount",
                        seat: "mine",
                        zone: "trash",
                        op: "gte",
                        value: 10,
                        raw: "there are 10 or more cards in your trash",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-006", compiled);
