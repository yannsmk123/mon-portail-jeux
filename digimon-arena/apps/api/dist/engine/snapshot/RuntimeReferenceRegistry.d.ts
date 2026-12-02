import type { RuntimeReferenceDescriptor } from "#api/engine/snapshot/RuntimeReferenceDescriptor";
type Factory = {
    key: string;
    describe: (value: object) => unknown | undefined;
    resolve: (payload: unknown) => object;
    beginDecode?: () => void;
};
export declare class RuntimeReferenceRegistry {
    #private;
    registerFactory(factory: Factory): void;
    describe(value: object): RuntimeReferenceDescriptor | undefined;
    beginDecode(): void;
    resolve({ key, payload }: RuntimeReferenceDescriptor): object;
}
export {};
//# sourceMappingURL=RuntimeReferenceRegistry.d.ts.map