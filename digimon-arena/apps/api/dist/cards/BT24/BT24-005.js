import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onAddDigivolutionCards",
                    triggerFilter: { isSelfRef: true },
                    addedDigivolutionCardFilter: { kind: ["Tamer"] },
                    actions: [{ kind: "RevealAdd", revealCount: 3, add: [], rest: "deckTopOrBottom" }],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT24-005", compiled);
