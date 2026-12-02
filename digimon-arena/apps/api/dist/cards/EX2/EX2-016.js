import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            levels: [3],
                            hostFilter: {
                                controllerDefault: "mine",
                                kind: ["Digimon"],
                                colors: ["Blue"],
                            },
                        },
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
registerIrCard("EX2-016", compiled);
