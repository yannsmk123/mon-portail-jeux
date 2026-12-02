import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldDigivolve",
                    sourceFilter: { controller: "mine", kind: ["Digimon"] },
                    into: { cardId: "BT11-059" },
                    actions: [
                        {
                            kind: "Replacement",
                            event: "wouldDigivolve",
                            mode: "reduceCost",
                            amount: 1,
                            scaling: {
                                per: 1,
                                filter: { zone: "battleArea", controller: "mine", kind: ["Tamer"], colors: ["Green", "Black"] },
                                unit: "cards",
                            },
                        },
                    ],
                },
            ],
        },
        {
            trigger: "AllTurns",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenDeletesInBattle",
                    sourceFilter: { isSelfRef: true },
                    actions: [{ kind: "Unsuspend", target: { filter: { isSelfRef: true }, count: 1, isSelf: true } }],
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT11-059", compiled);
