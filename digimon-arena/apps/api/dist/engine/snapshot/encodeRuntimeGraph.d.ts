import type { RuntimeReferenceRegistry } from "#api/engine/snapshot/RuntimeReferenceRegistry";
import type { RuntimeObjectDescriptor } from "#api/engine/snapshot/RuntimeObjectDescriptor";
import type { RuntimeCallback } from "#api/engine/snapshot/RuntimeCallback";
import type { RuntimeCallbackDescriptor } from "#api/engine/snapshot/RuntimeCallbackDescriptor";
import type { RuntimeGraphSnapshot } from "#api/engine/snapshot/RuntimeGraphSnapshot";
type Params = {
    value: unknown;
    references?: RuntimeReferenceRegistry;
    describeCallback?: (callback: RuntimeCallback) => RuntimeCallbackDescriptor;
    describeObject?: (value: object) => RuntimeObjectDescriptor | undefined;
};
export declare function encodeRuntimeGraph({ value, describeCallback, describeObject, references: externalReferences, }: Params): RuntimeGraphSnapshot;
export {};
//# sourceMappingURL=encodeRuntimeGraph.d.ts.map