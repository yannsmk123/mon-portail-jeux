/**
 * True when every color set can be assigned a distinct color (Kuhn's matching).
 * A card with no colors can never be assigned one, so it fails the requirement.
 */
export declare function canAssignDistinctColors(colorSets: readonly (readonly string[])[]): boolean;
/**
 * Greedily keep the picks, in order, that preserve a valid distinct-color assignment.
 * Used server-side to sanitize a submitted selection.
 */
export declare function filterToDistinctColors<T>(items: readonly T[], colorsOf: (item: T) => readonly string[]): T[];
//# sourceMappingURL=differentColors.d.ts.map