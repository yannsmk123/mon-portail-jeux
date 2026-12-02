import { registerIrCard } from "../../engine/effects/interpreter.js";
const compiled = {
    effects: [
        {
            trigger: "WhenDigivolving",
            actions: [
                {
                    kind: "GainKeyword",
                    target: { filter: { controller: "mine", kind: ["Digimon"] }, count: 2, upTo: true },
                    keyword: { keyword: "Reboot", raw: "＜Reboot＞" },
                    duration: "untilOpponentTurnEnd",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("ST5-12", compiled);
