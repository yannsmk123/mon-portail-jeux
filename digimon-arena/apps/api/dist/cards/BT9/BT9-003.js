import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenAddSecurity",
                    fireCondition: {
                        kind: "triggerSecurityIsYours",
                    },
                    actions: [
                        {
                            kind: "ModifyDP",
                            target: {
                                filter: {
                                    controller: "opponent",
                                    kind: ["Digimon"],
                                },
                                count: 1,
                            },
                            amount: -1000,
                            duration: "forTheTurn",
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
registerIrCard("BT9-003", compiled);
