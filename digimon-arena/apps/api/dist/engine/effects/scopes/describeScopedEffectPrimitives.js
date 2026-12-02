import { scopedPrimitiveDescriptors } from "#api/engine/effects/scopes/scopedPrimitiveDescriptors";
export function describeScopedEffectPrimitives({ value }) {
    const descriptor = scopedPrimitiveDescriptors.get(value);
    if (descriptor === undefined || Reflect.ownKeys(value).length !== descriptor.fields.size) {
        throw new Error("Unknown or modified scoped primitives");
    }
    for (const [key, expected] of descriptor.fields) {
        const field = Object.getOwnPropertyDescriptor(value, key);
        if (field === undefined || !("value" in field) || field.value !== expected) {
            throw new Error("Unknown or modified scoped primitives");
        }
    }
    return descriptor.params;
}
