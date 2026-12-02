import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Rule",
            actions: [
                {
                    kind: "GrantStatic",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    grant: "trait",
                    tokens: ["Aquatic"],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT18-020", compiled);
