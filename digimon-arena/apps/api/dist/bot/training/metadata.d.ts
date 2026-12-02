/** Fingerprint executable engine/policy code and the scoped card rules, not just deck names. */
export declare function trainingMetadata(): {
    schemaVersion: number;
    statusFields: ("attacksAtStartOfMainPhase" | "burstDigivolvePendingTrash" | "cannotActivateWhenDigivolving" | "cannotAttack" | "cannotBlock" | "cannotDigivolve" | "cannotSuspend" | "cannotUnsuspend" | "enteredByEffect" | "immuneToOpponentDigimonEffects" | "immuneToOpponentOptionEffects" | "immuneToOpponentTamerEffects" | "placedByEffect" | "protectedFromDeDigivolve" | "protectedFromDpReduction" | "protectedFromEffectDeletion" | "protectedFromEffectReturn" | "summoningSick")[];
    keywords: ("Alliance" | "Armor Purge" | "Ascension" | "Barrier" | "BlastDNADigivolve" | "BlastDigivolve" | "Blitz" | "Blocker" | "Collision" | "DeDigivolve" | "Decode" | "Decoy" | "Delay" | "Detach" | "DigiBurst" | "DigiXrosSubstitute" | "Digisorption" | "Draw" | "Engage" | "Evade" | "Execute" | "Fortitude" | "Fragment" | "Guard" | "IceClad" | "Jamming" | "Link" | "LinkMax" | "MaterialSave" | "Mind Link" | "Overclock" | "Partition" | "Piercing" | "Progress" | "Raid" | "Reboot" | "Recovery" | "Retaliation" | "Rush" | "Save" | "Scapegoat" | "SecurityAttack" | "Succession" | "Training" | "UseReq" | "Vortex")[];
    engineSha256: string;
    decks: {
        version: string;
        name: string;
        sha256: string;
    }[];
    cardIds: string[];
};
//# sourceMappingURL=metadata.d.ts.map