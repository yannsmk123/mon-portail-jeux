import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenSecurityRemoved",
                    sourceFilter: { controller: "opponent" },
                    fireCondition: {
                        kind: "triggerRemovedSecuritySeat",
                        seat: "opponent",
                    },
                    actions: [
                        {
                            kind: "Delete",
                            target: {
                                filter: {
                                    controller: "opponent",
                                    kind: ["Digimon"],
                                    dp: {
                                        op: "lte",
                                        value: 3000,
                                    },
                                },
                                count: 1,
                            },
                            optional: true,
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
registerIrCard("BT24-001", compiled);
