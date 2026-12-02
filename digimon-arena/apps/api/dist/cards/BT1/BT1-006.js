import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            isInherited: true,
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: { kind: "zoneCount", seat: "mine", zone: "security", op: "gte", value: 5 },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-006", compiled);
export default compiled;
