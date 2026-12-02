import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDeletesInBattle",
                    sourceFilter: { isSelfRef: true },
                    actions: [
                        {
                            kind: "GainMemory",
                            amount: 1,
                            condition: {
                                kind: "selfColorCount",
                                value: 2,
                                raw: "this Digimon has 2 or more colors",
                            },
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
registerIrCard("BT16-004", compiled);
export { compiled };
