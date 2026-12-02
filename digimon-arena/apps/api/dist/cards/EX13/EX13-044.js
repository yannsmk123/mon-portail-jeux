import { registerIrCard } from "../../engine/effects/interpreter.js";
const dracomonOrExamonText = {
    controller: "mine",
    kind: ["Digimon"],
    nameOrTrait: [{ tokens: ["Dracomon", "Examon"], match: "text" }],
    printedTextOnly: true,
};
const suspendUpToTwo = {
    effectTextPart: "[On Play] [When Digivolving] You may suspend up to 2 Digimon or Tamers.",
    kind: "Suspend",
    target: {
        filter: { controllerDefault: "any", kind: ["Digimon", "Tamer"] },
        count: 2,
        upTo: true,
    },
    optional: true,
    raw: "You may suspend up to 2 Digimon or Tamers",
};
const lockTwoOpponentPermanents = {
    effectTextPart: "Then, 2 of your opponent's Digimon or Tamers can't unsuspend until their turn ends.",
    kind: "Restrict",
    target: { filter: { controller: "opponent", kind: ["Digimon", "Tamer"] }, count: 2 },
    restriction: "unsuspend",
    duration: "untilOpponentTurnEnd",
    raw: "2 of your opponent's Digimon or Tamers can't unsuspend until their turn ends",
};
const suspendWindow = (trigger) => ({
    trigger,
    actions: [suspendUpToTwo, lockTwoOpponentPermanents],
});
const battleOnAllySuspend = {
    kind: "SubTrigger",
    event: "whenSuspended",
    sourceFilter: { controller: "mine", kind: ["Digimon"] },
    actions: [
        {
            kind: "Battle",
            attacker: { filter: dracomonOrExamonText, count: 1 },
            defender: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 1 },
            optional: true,
        },
    ],
    raw: "When any of your Digimon suspend, 1 of your Digimon with [Dracomon] or [Examon] in its text may battle 1 of your opponent's Digimon",
};
const battleClause = (isInherited) => ({
    trigger: "AllTurns",
    frequency: "OncePerTurn",
    ...(isInherited ? { isInherited: true } : {}),
    actions: [battleOnAllySuspend],
});
export const compiled = {
    effects: [
        {
            trigger: "Static",
            actions: [],
            keywords: [
                { keyword: "Piercing", raw: "＜Piercing＞" },
                { keyword: "Blocker", raw: "＜Blocker＞" },
            ],
        },
        suspendWindow("OnPlay"),
        suspendWindow("WhenDigivolving"),
        battleClause(false),
        battleClause(true),
    ],
    coverage: "full",
    residual: [],
    digivolutionRequirement: [{ namesExact: ["Groundramon", "Wingdramon"], cost: 3, isAlternate: true }],
    assemblyRequirement: [
        {
            materials: [5, 4, 3].map((level) => ({
                count: 1,
                level,
                nameOrTrait: [{ tokens: ["Dracomon", "Examon"], match: "text" }],
            })),
            reduceCost: 5,
        },
    ],
};
registerIrCard("EX13-044", compiled);
