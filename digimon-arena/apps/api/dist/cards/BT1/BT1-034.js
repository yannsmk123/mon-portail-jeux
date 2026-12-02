import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            isInherited: true,
            actions: [
                {
                    kind: "Restrict",
                    target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                    restriction: "cantBeBlockedByNoDigivolution",
                    duration: "forTheTurn",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-034", compiled);
export default compiled;
