import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Evade",
                    raw: "＜Evade＞",
                },
            ],
        },
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "TrashDigivolution",
                    target: {
                        filter: {
                            controller: "opponent",
                            kind: ["Digimon"],
                        },
                        count: 1,
                    },
                    amount: 1,
                    fromTop: false,
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT13-023", compiled);
