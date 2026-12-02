import type { RuntimeCallback } from "#api/engine/snapshot/RuntimeCallback";
import type { RuntimeCallbackDescriptor } from "#api/engine/snapshot/RuntimeCallbackDescriptor";
type TrackParams = RuntimeCallbackDescriptor & {
    callback: RuntimeCallback;
};
type RegisterParams = {
    key: string;
    create: (payload: unknown) => RuntimeCallback;
    snapshotPayload?: (payload: unknown) => unknown;
};
export declare class RuntimeCallbackRegistry {
    #private;
    registerFactory(factory: RegisterParams): void;
    create<T extends RuntimeCallback>({ key, payload }: RuntimeCallbackDescriptor): T;
    track({ callback, key, payload }: TrackParams): void;
    describe(callback: RuntimeCallback): RuntimeCallbackDescriptor;
}
export {};
//# sourceMappingURL=RuntimeCallbackRegistry.d.ts.map