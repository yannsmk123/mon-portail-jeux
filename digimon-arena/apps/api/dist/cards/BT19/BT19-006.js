import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "Return",
                    target: {
                        filter: {
                            zone: "trash",
                            controller: "mine",
                            kind: ["Digimon"],
                            colors: ["Purple"],
                            levels: [3],
                        },
                        count: 1,
                    },
                    to: "hand",
                    condition: {
                        kind: "not",
                        condition: {
                            kind: "triggerRemovalCause",
                            removalCause: "byBattle",
                            raw: "deleted by battle",
                        },
                        raw: "deleted other than by battle",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT19-006", compiled);
