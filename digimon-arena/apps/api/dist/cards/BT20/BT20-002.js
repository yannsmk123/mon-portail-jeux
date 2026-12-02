import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "WhenAttacking",
            actions: [
                {
                    kind: "Draw",
                    controller: "mine",
                    amount: 1,
                    condition: {
                        kind: "selfTopHasText",
                        filter: { nameOrTrait: [{ tokens: ["Dracomon", "Examon"], match: "text" }] },
                        raw: "this Digimon has [Dracomon]/[Examon] in its text",
                    },
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT20-002", compiled);
