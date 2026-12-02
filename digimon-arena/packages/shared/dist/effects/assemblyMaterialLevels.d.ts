/**
 * Levels a trash card may count as when it fills an Assembly slot. EX9-062 SkullGreymon prints
 * "This card is also treated as level 4 for [Kimeramon]'s assembly": an extra permission for that
 * recipe only, so its catalog level stays 5 everywhere else.
 */
export declare function assemblyMaterialLevels(material: {
    cardId: string;
    level?: number;
}, destination?: {
    nameEn: string;
}): (number | undefined)[];
//# sourceMappingURL=assemblyMaterialLevels.d.ts.map