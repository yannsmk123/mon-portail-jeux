import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Digivolve",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    into: {
                        controllerDefault: "mine",
                        kind: ["Digimon"],
                        nameOrTrait: [
                            {
                                tokens: ["Chronicle"],
                                match: "trait",
                            },
                        ],
                    },
                    from: ["hand"],
                    payCost: true,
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
registerIrCard("P-176", compiled);
