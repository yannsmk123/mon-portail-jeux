import { Schema } from "@colyseus/schema";
type SchemaClass = typeof Schema & {
    new (): Schema;
};
/**
 * Restores two @colyseus/schema 3 behaviors that version 5 dropped and that the client, the bot
 * harness and many tests rely on. Only the classes passed in are affected.
 *
 * 1. Own, enumerable field accessors. Version 5 keeps field accessors on the prototype, so
 *    `{ ...permanent }` or `Object.keys(state)` see no fields at all. Version 3 installed them
 *    on each instance.
 * 2. Field defaults on decoded instances. Version 5 builds them with `Object.create(prototype)`,
 *    so a field the server withholds (the hidden deck, the opponent's hand, an unrevealed
 *    `cardId`) decodes as `undefined` instead of its declared default.
 */
export declare function installSchemaCompat(classes: readonly SchemaClass[]): void;
export {};
//# sourceMappingURL=schemaCompat.d.ts.map