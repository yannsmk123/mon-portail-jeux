import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            isInherited: true,
            frequency: "OncePerTurn",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "opponentHas",
                        countMin: 1,
                        filter: { kind: ["Digimon"], zone: "battleArea", digivolutionCards: "none" },
                    },
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-003", compiled);
export default compiled;
