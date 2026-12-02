import { registerIrCard } from "../../engine/effects/interpreter.js";
export const compiled = {
    effects: [
        {
            trigger: "YourTurn",
            actions: [
                {
                    kind: "GainKeyword",
                    target: {
                        filter: {
                            isSelfRef: true,
                        },
                        count: 1,
                        isSelf: true,
                    },
                    keyword: {
                        keyword: "Jamming",
                        raw: "＜Jamming＞",
                    },
                    duration: "permanent",
                    condition: {
                        kind: "opponentHasNone",
                        filter: {
                            digivolutionCardsCompareToSource: "gte",
                            controllerDefault: "opponent",
                            kind: ["Digimon"],
                        },
                        raw: "your opponent has no Digimon with as many or more digivolution cards as this Digimon",
                    },
                },
            ],
            isInherited: true,
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT14-002", compiled);
