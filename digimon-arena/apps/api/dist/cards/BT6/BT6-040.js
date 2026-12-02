import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenSecurityRemoved",
                    sourceFilter: {
                        controller: "mine",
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
registerIrCard("BT6-040", compiled);
