import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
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
                    grant: "name",
                    tokens: ["Mamemon"],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-061", compiled);
