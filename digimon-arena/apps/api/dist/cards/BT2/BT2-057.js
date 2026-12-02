import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "Aura",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    effect: {
                        kind: "keyword",
                        keyword: {
                            keyword: "Jamming",
                            raw: "＜Jamming＞",
                        },
                    },
                    while: {
                        kind: "selfHasKeyword",
                        keyword: "Reboot",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT2-057", compiled);
