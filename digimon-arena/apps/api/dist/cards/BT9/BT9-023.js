import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Restrict",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    restriction: "cantBeBlocked",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [
        {
            names: ["Gammamon"],
            cost: 2,
            isAlternate: true,
        },
    ],
};
registerIrCard("BT9-023", compiled);
