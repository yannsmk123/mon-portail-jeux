import { registerIrCard } from "../../engine/effects/interpreter.js";
const opponentDigimonOrTamer = {
    filter: { controller: "opponent", kind: ["Digimon", "Tamer"] },
    count: 1,
};
const lockUnsuspend = {
    kind: "Restrict",
    target: opponentDigimonOrTamer,
    restriction: "unsuspend",
    duration: "untilOpponentTurnEnd",
};
const suspendOnSelfSuspend = {
    kind: "SubTrigger",
    event: "whenSuspended",
    sourceFilter: { isSelfRef: true },
    actions: [{ kind: "Suspend", target: opponentDigimonOrTamer }],
};
const compiled = {
    effects: [
        { trigger: "OnPlay", actions: [lockUnsuspend] },
        { trigger: "WhenDigivolving", actions: [lockUnsuspend] },
        { trigger: "AllTurns", actions: [suspendOnSelfSuspend] },
        {
            trigger: "AllTurns",
            isInherited: true,
            actions: [
                {
                    kind: "Aura",
                    target: {
                        filter: { controller: "mine", kind: ["Digimon"], suspended: true },
                        count: "all",
                    },
                    effect: { kind: "modifyDP", amount: 1000 },
                    raw: "All of your suspended Digimon get +1000 DP",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
export { compiled };
registerIrCard("EX13-040", compiled);
