import { $numFields, $values, ArraySchema, MapSchema, Schema } from "@colyseus/schema";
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
export function installSchemaCompat(classes) {
    const ownAccessors = new Map();
    for (const klass of classes)
        ownAccessors.set(klass, enumerableAccessors(klass));
    const initialize = Schema.initialize;
    Schema.initialize = function (instance) {
        initialize.call(this, instance);
        const accessors = ownAccessors.get(instance.constructor);
        if (accessors !== undefined)
            Object.defineProperties(instance, accessors);
    };
    for (const klass of classes) {
        const accessors = ownAccessors.get(klass);
        const defaults = decoderDefaults(klass);
        const initializeForDecoder = klass.initializeForDecoder;
        klass.initializeForDecoder = function () {
            const instance = initializeForDecoder.call(this);
            Object.defineProperties(instance, accessors);
            const values = instance[$values];
            for (const [index, createDefault] of defaults)
                values[index] = createDefault();
            return instance;
        };
    }
}
function fieldNames(klass) {
    const metadata = klass[Symbol.metadata];
    const lastFieldIndex = metadata[$numFields];
    const names = new Map();
    for (let index = 0; index <= lastFieldIndex; index++) {
        const field = metadata[index];
        if (field !== undefined)
            names.set(index, field.name);
    }
    return names;
}
function enumerableAccessors(klass) {
    const accessors = {};
    for (const name of fieldNames(klass).values()) {
        const descriptor = prototypeDescriptor(klass.prototype, name);
        if (descriptor !== undefined)
            accessors[name] = { ...descriptor, enumerable: true, configurable: true };
    }
    return accessors;
}
function prototypeDescriptor(prototype, name) {
    for (let current = prototype; current !== null; current = Object.getPrototypeOf(current)) {
        const descriptor = Object.getOwnPropertyDescriptor(current, name);
        if (descriptor !== undefined)
            return descriptor;
    }
    return undefined;
}
function decoderDefaults(klass) {
    const template = new klass();
    const defaults = new Map();
    for (const [index, name] of fieldNames(klass)) {
        const value = template[name];
        if (value === undefined)
            continue;
        if (value instanceof ArraySchema)
            defaults.set(index, () => ArraySchema.initializeForDecoder());
        else if (value instanceof MapSchema)
            defaults.set(index, () => MapSchema.initializeForDecoder());
        else if (value instanceof Schema) {
            const childClass = value.constructor;
            defaults.set(index, () => childClass.initializeForDecoder());
        }
        else
            defaults.set(index, () => value);
    }
    return defaults;
}
//# sourceMappingURL=schemaCompat.js.map