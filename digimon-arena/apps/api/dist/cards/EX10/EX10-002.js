import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenAttackTargetSwitched",
                    actions: [
                        {
                            kind: "Draw",
                            controller: "mine",
                            amount: 1,
                        },
                    ],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
export { compiled };
registerIrCard("EX10-002", compiled);
