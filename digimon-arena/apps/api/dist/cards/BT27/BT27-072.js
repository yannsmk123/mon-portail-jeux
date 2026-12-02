import { registerIrCard } from "#api/engine/effects/interpreter";
function buildBorrowEffect(trigger) {
    return {
        trigger,
        frequency: "OncePerTurn",
        sharedUseKey: "mamemon-deletion",
        actions: [
            {
                kind: "ActivateForeignEffect",
                zone: "digivolutionCards",
                fromTriggers: ["OnDeletion"],
                filter: { kind: ["Digimon"], nameOrTrait: [{ tokens: ["Mamemon"], match: "name" }] },
                count: 1,
                asEffectOf: "this Digimon",
            },
        ],
    };
}
const aura = ["Alliance", "Reboot", "Blocker"].map((keyword) => ({
    kind: "GainKeyword",
    target: {
        filter: { controller: "mine", kind: ["Digimon"], nameOrTrait: [{ tokens: ["Mamemon"], match: "name" }] },
        count: "all",
    },
    keyword: { keyword },
    duration: "permanent",
}));
export const compiled = {
    effects: [
        buildBorrowEffect("WhenDigivolving"),
        buildBorrowEffect("WhenAttacking"),
        { trigger: "AllTurns", actions: aura },
    ],
    digivolutionRequirement: [
        { level: 6, names: ["Mamemon"], excludeTraits: ["X Antibody"], cost: 1, isAlternate: true },
    ],
    coverage: "full",
    residual: [],
};
registerIrCard("BT27-072", compiled);
