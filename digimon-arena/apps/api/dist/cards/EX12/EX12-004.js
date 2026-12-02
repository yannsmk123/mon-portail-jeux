import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "YourTurn",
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
                        keyword: "Execute",
                        raw: "＜Execute＞",
                    },
                    duration: "permanent",
                    condition: {
                        kind: "selfHasTrait",
                        filter: {
                            nameOrTrait: [
                                {
                                    tokens: ["TB"],
                                    match: "trait",
                                },
                            ],
                        },
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX12-004", compiled);
