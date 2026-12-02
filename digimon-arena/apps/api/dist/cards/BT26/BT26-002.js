import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDigivolutionTrashed",
                    sourceFilter: { controller: "mine", kind: ["Tamer"], byEffect: true },
                    actions: [{ kind: "Draw", controller: "mine", amount: 1 }],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT26-002", compiled);
