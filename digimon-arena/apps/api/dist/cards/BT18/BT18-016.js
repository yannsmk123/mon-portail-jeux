import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [],
            keywords: [
                {
                    keyword: "Blitz",
                    raw: "＜Blitz＞",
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
                    amount: 2000,
                    duration: "untilOpponentTurnEnd",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT18-016", compiled);
