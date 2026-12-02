/** Stable identities for semantic fixture aliases, independent of array order. */
export declare function fixtureInstanceId(alias: string): string;
export declare function fixturePermanentId(alias: string): string;
/** Select an explicitly authored variant, reporting an invalid test parameter immediately. */
export declare function fixtureVariant<T>(variants: Readonly<Record<string, T>>, key: string | number): T;
/** Address a card in an explicitly ordered fixture pile, including a seeded top/source. */
export declare function fixtureZoneId(fixture: import("./types.js").ScenarioFixture, seat: 0 | 1, zone: "hand" | "deck" | "eggDeck" | "trash" | "security" | "field" | "source" | "breeding", index: number, sourceIndex?: number): string;
//# sourceMappingURL=references.d.ts.map