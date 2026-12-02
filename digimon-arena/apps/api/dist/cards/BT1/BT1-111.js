import { registerIrCard } from "../../engine/effects/interpreter.js";
const lowDp = {
    controller: "opponent",
    kind: ["Digimon"],
    zone: "battleArea",
    dp: { op: "lte", value: 5000 },
};
const one = { kind: "Suspend", target: { filter: { controller: "opponent", kind: ["Digimon"] }, count: 1 } };
const twoLow = { kind: "Suspend", target: { filter: lowDp, count: 2 } };
const modal = { kind: "Modal", choose: 1, options: [[one], [twoLow]] };
const mode = {
    effectTextPart: "[Main] Suspend 1 of your opponent's Digimon, or 2 of your opponent's Digimon with 5000 DP or less.",
    kind: "ConditionalBranch",
    condition: {
        kind: "opponentHas",
        countMin: 2,
        filter: { zone: "battleArea", kind: ["Digimon"], dp: { op: "lte", value: 5000 } },
    },
    ifTrue: [modal],
    ifFalse: [one],
};
export const compiled = {
    effects: [
        { trigger: "Main", actions: [mode] },
        { trigger: "Security", actions: [mode] },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-111", compiled);
export default compiled;
