import { registerIrCard } from "../../engine/effects/interpreter.js";
const playOnOpponentChange = {
    kind: "PlayWithoutCost",
    target: {
        filter: {
            controller: "mine",
            kind: ["Digimon"],
            colors: ["Purple"],
            levelComparison: { op: "lte", value: 4 },
        },
        count: 1,
    },
    from: ["trash"],
    payCost: false,
    optional: true,
    cost: {
        kind: "trash",
        target: { filter: { isSelfRef: true, zone: "digivolutionCards" }, count: 2 },
        raw: "By trashing any 2 of this Digimon's digivolution cards",
    },
};
const grantEndOfTurnDeletion = {
    kind: "GainTriggeredEffect",
    target: {
        filter: { controller: "opponent", kind: ["Digimon", "Tamer"] },
        count: 1,
    },
    gainedTrigger: "EndOfYourTurn",
    gainedActions: [
        {
            kind: "Delete",
            target: { filter: { controller: "mine", kind: ["Digimon"] }, count: 1 },
        },
    ],
    duration: "untilOpponentTurnEnd",
};
const compiled = {
    effects: [
        { trigger: "OnPlay", actions: [grantEndOfTurnDeletion] },
        { trigger: "WhenDigivolving", actions: [grantEndOfTurnDeletion] },
        {
            trigger: "AllTurns",
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenPlayed",
                    sourceFilter: { controller: "opponent", kind: ["Digimon"] },
                    oncePerTurnKey: "EX10-058/all-turns",
                    actions: [playOnOpponentChange],
                },
                {
                    kind: "SubTrigger",
                    event: "onDeletionOf",
                    sourceFilter: { controller: "opponent", kind: ["Digimon"] },
                    oncePerTurnKey: "EX10-058/all-turns",
                    actions: [playOnOpponentChange],
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
    digiXrosRequirement: [
        {
            materials: [{ traits: ["Bagra Army"] }],
            count: 2,
            costReduction: 2,
            maxMaterials: 2,
        },
    ],
};
export { compiled };
registerIrCard("EX10-058", compiled);
