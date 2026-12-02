import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "ReturnToEggDeck",
                    target: { filter: { controller: "mine", zone: "trash", kind: ["DigiEgg"] }, count: 1 },
                    from: ["trash"],
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Replacement",
                    event: "wouldDigivolve",
                    sourceFilter: { controller: "mine", kind: ["Digimon"], zone: "battleArea" },
                    into: { kind: ["Digimon"], effectTextContains: "Digi-Burst" },
                    actions: [
                        {
                            kind: "Replacement",
                            event: "wouldDigivolve",
                            mode: "reduceCost",
                            amount: 1,
                            optional: true,
                            cost: { kind: "suspend", target: { filter: { isSelfRef: true }, count: 1, isSelf: true } },
                        },
                    ],
                },
            ],
        },
        {
            trigger: "Security",
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: { filter: { isSelfRef: true }, count: 1 },
                    from: ["security"],
                    payCost: false,
                },
            ],
            isSecurity: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT4-095", compiled);
