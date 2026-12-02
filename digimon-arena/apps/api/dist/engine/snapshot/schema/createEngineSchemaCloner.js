import { $changes, $childType, $numFields, $values, ArraySchema, Schema } from "@colyseus/schema";
import { ENGINE_SCHEMA_CLASSES } from "#api/engine/snapshot/schema/ENGINE_SCHEMA_CLASSES";
let classPlans;
export function createEngineSchemaCloner() {
    const plans = getClassPlans();
    const copies = new Map();
    function cloneSchema(source) {
        const existing = copies.get(source);
        if (existing !== undefined)
            return existing;
        const plan = plans.get(source.constructor);
        if (plan === undefined)
            throw new Error(`Engine schema cloner has no plan for ${source.constructor.name}`);
        const instance = Object.create(plan.prototype);
        Schema.initialize(instance);
        copies.set(source, instance);
        const sourceValues = valuesOf(source);
        const values = valuesOf(instance);
        for (const field of plan.fields) {
            const value = sourceValues[field.index];
            if (value === undefined || value === null || field.kind === "primitive") {
                values[field.index] = value;
            }
            else if (field.kind === "schema") {
                const child = cloneSchema(value);
                changeTreeOf(child).setParent(instance, undefined, field.index);
                values[field.index] = child;
            }
            else {
                values[field.index] = cloneArray(value, field.kind === "schemaArray", instance, field.index);
            }
        }
        for (const name of plan.dataProperties) {
            if (Object.hasOwn(source, name)) {
                instance[name] = copyPlainData(source[name]);
            }
        }
        return instance;
    }
    function cloneArray(source, schemaChildren, parent, index) {
        const existing = copies.get(source);
        if (existing !== undefined)
            return existing;
        const array = new ArraySchema();
        copies.set(source, array);
        const sourceItems = source.items;
        let items;
        if (schemaChildren) {
            items = new Array(sourceItems.length);
            for (let position = 0; position < sourceItems.length; position++) {
                const child = cloneSchema(sourceItems[position]);
                items[position] = child;
                changeTreeOf(child).setParent(array, undefined, position);
            }
        }
        else {
            items = sourceItems.slice();
        }
        array[$childType] = source[$childType];
        array.items = items;
        array.tmpItems = items.slice();
        changeTreeOf(array).setParent(parent, undefined, index);
        return array;
    }
    return {
        clone: (source) => {
            copies.clear();
            return cloneSchema(source);
        },
        cloneOf: (source) => copies.get(source),
    };
}
function getClassPlans() {
    if (classPlans !== undefined)
        return classPlans;
    classPlans = new Map(ENGINE_SCHEMA_CLASSES.map(({ constructor }) => [constructor, planFor(constructor)]));
    return classPlans;
}
function planFor(SchemaClass) {
    const metadata = SchemaClass[Symbol.metadata];
    const lastIndex = metadata[$numFields];
    const fields = [];
    const annotated = new Set();
    for (let index = 0; index <= lastIndex; index++) {
        const field = metadata[index];
        if (field === undefined)
            continue;
        annotated.add(field.name);
        fields.push({ index, kind: fieldKind(field.type) });
    }
    const template = new SchemaClass();
    const dataProperties = Object.entries(Object.getOwnPropertyDescriptors(template))
        .filter(([name, descriptor]) => !annotated.has(name) && descriptor.get === undefined)
        .map(([name]) => name);
    return { prototype: SchemaClass.prototype, fields, dataProperties };
}
function fieldKind(type) {
    if (typeof type === "string")
        return "primitive";
    if (typeof type === "function")
        return "schema";
    const child = Array.isArray(type) ? type[0] : type.array;
    if (child === undefined)
        throw new Error("Engine schema cloner found an unsupported container field");
    return typeof child === "function" ? "schemaArray" : "primitiveArray";
}
function valuesOf(instance) {
    return instance[$values];
}
function changeTreeOf(instance) {
    return instance[$changes];
}
function copyPlainData(value) {
    if (value === null || typeof value !== "object")
        return value;
    if (Array.isArray(value))
        return value.map(copyPlainData);
    if (Object.getPrototypeOf(value) !== Object.prototype) {
        throw new Error("Engine schema cloner found an unsupported data property value");
    }
    const copy = {};
    for (const key of Object.keys(value))
        copy[key] = copyPlainData(value[key]);
    return copy;
}
