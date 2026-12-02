import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnDeletion",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            colors: ["Purple"],
                            levels: [3],
                        },
                        count: 1,
                    },
                    from: ["trash"],
                    payCost: false,
                    optional: true,
                    bindResultAs: "playedByJokermon",
                    suppressOnPlayEffects: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT5-078", compiled);
