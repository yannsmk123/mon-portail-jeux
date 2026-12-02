import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [{ keyword: "SecurityAttack", amount: 2, raw: "＜Security Attack +2＞" }],
        },
        { trigger: "WhenAttacking", actions: [{ kind: "GainMemory", amount: -5 }] },
        {
            trigger: "YourTurn",
            isInherited: true,
            actions: [
                {
                    kind: "ModifyDP",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    amount: 3000,
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-114", compiled);
export default compiled;
