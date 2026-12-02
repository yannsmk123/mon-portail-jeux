import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Suspend",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon", "Tamer"],
                        },
                        count: 1,
                    },
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Suspend",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon", "Tamer"],
                        },
                        count: 1,
                    },
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenEffectSuspends",
                    sourceFilter: {
                        kind: ["Digimon", "Tamer"],
                    },
                    actions: [
                        {
                            kind: "Unsuspend",
                            target: {
                                filter: {
                                    isSelfRef: true,
                                },
                                count: 1,
                                isSelf: true,
                            },
                            optional: true,
                        },
                    ],
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-053", compiled);
