import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                {
                    keyword: "Reboot",
                    raw: "＜Reboot＞",
                },
            ],
        },
        {
            trigger: "OpponentsTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenUnsuspended",
                    sourceFilter: {
                        controller: "opponent",
                        kind: ["Digimon"],
                    },
                    actions: [
                        {
                            kind: "DeDigivolve",
                            target: {
                                sourceRef: "triggerSubject",
                                filter: {
                                    controllerDefault: "opponent",
                                    kind: ["Digimon"],
                                },
                                count: 1,
                            },
                            amount: 1,
                        },
                    ],
                },
            ],
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("EX2-037", compiled);
