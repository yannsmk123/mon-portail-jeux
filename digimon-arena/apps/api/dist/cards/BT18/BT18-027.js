import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            colors: ["Blue"],
                            levels: [3],
                        },
                        orFilters: [{ controller: "mine", kind: ["Tamer"] }],
                        count: 1,
                    },
                    from: ["digivolutionCards"],
                    payCost: false,
                    optional: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT18-027", compiled);
