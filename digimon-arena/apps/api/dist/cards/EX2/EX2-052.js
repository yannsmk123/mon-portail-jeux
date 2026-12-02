import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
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
                            keyword: "Rush",
                            raw: "＜Rush＞",
                        },
                    },
                    while: {
                        kind: "youHave",
                        filter: {
                            zone: "battleArea",
                            controllerDefault: "mine",
                            nameOrTrait: [
                                {
                                    tokens: ["Mother D-Reaper"],
                                    match: "nameExact",
                                },
                            ],
                        },
                        raw: "you have a [Mother D-Reaper] in play",
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-052", compiled);
