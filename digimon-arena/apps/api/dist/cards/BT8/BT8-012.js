import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Armor Purge",
                    raw: "＜Armor Purge＞",
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "ModifyDP",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    amount: 3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT8-012", compiled);
