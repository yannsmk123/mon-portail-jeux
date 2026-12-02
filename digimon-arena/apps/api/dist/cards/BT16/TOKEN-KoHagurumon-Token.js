import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                { keyword: "Blocker", raw: "＜Blocker＞" },
                { keyword: "Decoy", raw: "＜Decoy (Black)＞" },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Restrict",
                    target: {
                        filter: { isSelfRef: true },
                        count: 1,
                        isSelf: true,
                    },
                    restriction: "attack",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("TOKEN-KoHagurumon-Token", compiled);
