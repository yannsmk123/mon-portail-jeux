import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Link",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            nameOrTrait: [{ tokens: ["Seven Code"], match: "trait" }],
                            or: [{ zone: "hand" }, { zone: "digivolutionCards", hostFilter: { isSelfRef: true } }],
                        },
                        count: 1,
                    },
                    from: ["hand", "digivolutionCards"],
                    costDelta: -2,
                    optional: true,
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT26-007", compiled);
