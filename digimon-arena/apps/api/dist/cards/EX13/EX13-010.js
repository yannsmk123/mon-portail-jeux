import { registerIrCard } from "../../engine/effects/interpreter.js";
const didNotDelete = {
    kind: "ifThisEffectDidNotDelete",
    raw: "this effect didn't delete",
};
const deletionTarget = {
    filter: {
        controller: "opponent",
        kind: ["Digimon"],
        dp: {
            op: "lte",
            value: 4000,
        },
    },
    count: 1,
};
const selfTarget = {
    filter: {
        isSelfRef: true,
    },
    count: 1,
    isSelf: true,
};
const clause = () => [
    {
        kind: "Delete",
        target: deletionTarget,
    },
    {
        kind: "GainKeyword",
        target: selfTarget,
        keyword: {
            keyword: "Raid",
            raw: "＜Raid＞",
        },
        duration: "forTheTurn",
        condition: didNotDelete,
    },
    {
        kind: "ModifyDP",
        target: selfTarget,
        amount: 3000,
        duration: "forTheTurn",
        condition: didNotDelete,
    },
];
const compiled = {
    effects: [
        {
            trigger: "WhenMoving",
            actions: clause(),
        },
        {
            trigger: "WhenDigivolving",
            actions: clause(),
        },
        {
            trigger: "AllTurns",
            isInherited: true,
            actions: [
                {
                    kind: "DeletionMaxDpModifier",
                    amount: 2000,
                    scope: "self",
                    duration: "permanent",
                },
            ],
        },
    ],
    coverage: "full",
    residual: [],
};
export { compiled };
registerIrCard("EX13-010", compiled);
