import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: { kind: "triggerRemovalCause", removalCause: "byEffect" },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-071", compiled);
