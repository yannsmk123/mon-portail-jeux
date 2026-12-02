import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "OnPlay",
            actions: [
                {
                    kind: "RevealAdd",
                    revealCount: 3,
                    add: [{ filter: { kind: ["Digimon"], levels: [4] }, count: 1, to: "hand" }],
                    rest: "deckBottomAnyOrder",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT1-067", compiled);
export default compiled;
