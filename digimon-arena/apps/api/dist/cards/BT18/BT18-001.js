import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Delete",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                            dp: {
                                op: "lte",
                                value: 3000,
                            },
                        },
                        count: 1,
                    },
                    condition: {
                        kind: "youHave",
                        filter: {
                            controllerDefault: "mine",
                            kind: ["Tamer"],
                            colors: ["Red"],
                        },
                        raw: "you have a red Tamer",
                    },
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT18-001", compiled);
