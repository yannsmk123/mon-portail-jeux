import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "GainKeyword",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    keyword: { keyword: "SecurityAttack", amount: 1, raw: "＜Security Attack +1＞" },
                    duration: "forTheTurn",
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "DisableSecurityEffect",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    sourceKind: "option",
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-025", compiled);
