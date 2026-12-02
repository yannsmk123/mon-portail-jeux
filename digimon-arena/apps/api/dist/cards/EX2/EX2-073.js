import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            superlative: "highestDP",
                        },
                        count: "all",
                    },
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "SecurityManipulation",
                    op: "trashTop",
                    controller: "opponent",
                    amount: 1,
                    scaling: {
                        per: 10,
                        filter: {
                            zone: "trash",
                            controller: "opponent",
                        },
                        unit: "cards",
                        bonus: 1,
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-073", compiled);
