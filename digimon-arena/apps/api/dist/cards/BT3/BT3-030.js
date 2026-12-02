import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: {
                        filter: {
                            zone: "digivolutionCards",
                            controller: "mine",
                            kind: ["Digimon"],
                            levelComparison: { op: "lte", value: 4 },
                        },
                        count: 1,
                    },
                    from: ["digivolutionCards"],
                    payCost: false,
                    optional: true,
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "GainKeyword",
                    target: {
                        filter: {
                            controller: "mine",
                            kind: ["Digimon"],
                            levelComparison: { op: "lte", value: 4 },
                        },
                        count: "all",
                    },
                    keyword: { keyword: "Jamming", raw: "＜Jamming＞" },
                    duration: "forTheTurn",
                    whileMatchesTargetFilter: true,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-030", compiled);
export default compiled;
