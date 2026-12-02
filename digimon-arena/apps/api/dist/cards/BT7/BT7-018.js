import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "Draw",
                    amount: 2,
                    controller: "mine",
                    condition: {
                        kind: "playedFromZone",
                        zone: "digivolutionCards",
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT7-018", compiled);
