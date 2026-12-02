import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "SubTrigger",
                    event: "onAddDigivolutionCards",
                    sourceFilter: { controllerDefault: "mine", byEffect: true },
                    triggerFilter: { isSelfRef: true },
                    addedDigivolutionCardFilter: {
                        kind: ["Digimon"],
                        nameOrTrait: [{ tokens: ["Aqua", "Sea Animal"], match: "traitContains" }],
                    },
                    actions: [{ kind: "Draw", controller: "mine", amount: 1 }],
                },
            ],
            isInherited: true,
            frequency: "OncePerTurn",
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT22-001", compiled);
