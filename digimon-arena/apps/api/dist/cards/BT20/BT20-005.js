import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "whenCheckedFaceUpSecurity",
                    sourceFilter: { isSelfRef: true },
                    actions: [
                        {
                            kind: "GainKeyword",
                            target: { filter: { isSelfRef: true }, count: 1, isSelf: true },
                            keyword: { keyword: "Jamming", raw: "＜Jamming＞" },
                            duration: "forTheTurn",
                        },
                    ],
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-005", compiled);
