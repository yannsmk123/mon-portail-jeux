import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenLinked",
                    triggerFilter: {
                        isSelfRef: true,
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
                            amount: -2000,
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
registerIrCard("BT22-003", compiled);
