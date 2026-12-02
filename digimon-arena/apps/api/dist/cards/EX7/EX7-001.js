import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Aura",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    effect: {
                        kind: "modifyDP",
                        amount: 2000,
                    },
                    while: {
                        kind: "opponentHas",
                        filter: {
                            controllerDefault: "opponent",
                            kind: ["Digimon"],
                        },
                        countMax: 1,
                        raw: "your opponent has 1 or fewer Digimon",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX7-001", compiled);
