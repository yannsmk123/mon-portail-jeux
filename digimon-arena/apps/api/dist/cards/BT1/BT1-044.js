import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    from: ["digivolutionCards"],
                    payCost: false,
                    target: {
                        filter: {
                            zone: "digivolutionCards",
                            controller: "mine",
                            kind: ["Digimon"],
                            levelComparison: { op: "lte", value: 4 },
                            hostFilter: { isSelfRef: true },
                        },
                        count: 1,
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-044", compiled);
export default compiled;
