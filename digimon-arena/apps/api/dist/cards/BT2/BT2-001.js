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
                        amount: 1000,
                    },
                    while: {
                        kind: "zoneCount",
                        seat: "opponent",
                        zone: "trash",
                        op: "gte",
                        value: 5,
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-001", compiled);
