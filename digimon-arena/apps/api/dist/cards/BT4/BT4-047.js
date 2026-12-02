import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [{ kind: "SecurityManipulation", op: "addTop", controller: "mine", source: "deck", amount: 2 }],
        },
        {
            trigger: "EndOfOpponentsTurn",
            actions: [{ kind: "SecurityManipulation", op: "trashTop", controller: "mine", amount: 1 }],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT4-047", compiled);
