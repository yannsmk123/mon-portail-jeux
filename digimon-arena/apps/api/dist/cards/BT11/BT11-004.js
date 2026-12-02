import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenPlayed",
                    sourceFilter: { controllerDefault: "mine", kind: ["Tamer"], colors: ["Green"] },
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
registerIrCard("BT11-004", compiled);
