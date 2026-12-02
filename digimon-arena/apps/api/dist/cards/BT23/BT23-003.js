import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenOptionPlayed",
                    sourceFilter: {
                        controller: "mine",
                        kind: ["Option"],
                        nameOrTrait: [{ tokens: ["CS"], match: "trait" }],
                    },
                    actions: [
                        {
                            kind: "Attack",
                            target: {
                                filter: { isSelfRef: true },
                                count: 1,
                                isSelf: true,
                            },
                            withoutSuspending: false,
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
registerIrCard("BT23-003", compiled);
