import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [
                {
                    kind: "GainKeyword",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    keyword: {
                        keyword: "Jamming",
                        raw: "＜Jamming＞",
                    },
                    duration: "permanent",
                },
            ],
            keywords: [
                {
                    keyword: "Piercing",
                    raw: "＜Piercing＞",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT3-055", compiled);
