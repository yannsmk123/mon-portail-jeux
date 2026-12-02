import { registerIrCard } from "../../engine/effects/interpreter.js";
const csDigimon = {
    controller: "mine",
    kind: ["Digimon"],
    nameOrTrait: [{ tokens: ["CS"], match: "trait" }],
};
export const compiled = {
    effects: [
        {
            trigger: "StartOfYourMainPhase",
            actions: [
                {
                    kind: "GainMemory",
                    amount: 1,
                    condition: {
                        kind: "opponentHas",
                        filter: { controllerDefault: "opponent", kind: ["Digimon"] },
                    },
                },
            ],
        },
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenOneOfYoursDigivolves",
                    sourceFilter: csDigimon,
                    actions: [
                        {
                            kind: "Digivolve",
                            target: { sourceRef: "triggerSubject", filter: csDigimon, count: 1 },
                            into: { controllerDefault: "mine", kind: ["Digimon"], nameOrTrait: csDigimon.nameOrTrait },
                            from: ["hand"],
                            payCost: false,
                            optional: true,
                            cost: {
                                kind: "suspend",
                                optional: true,
                                target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                                raw: "by suspending this Tamer",
                            },
                            condition: { kind: "triggerSubjectStackHasSameLevel" },
                            abortOnDecline: true,
                        },
                    ],
                },
            ],
        },
        {
            trigger: "Security",
            isSecurity: true,
            actions: [
                {
                    kind: "PlayWithoutCost",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    payCost: false,
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT22-093", compiled);
export default compiled;
