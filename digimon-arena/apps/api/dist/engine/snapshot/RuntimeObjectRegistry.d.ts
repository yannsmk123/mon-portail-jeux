import type { RuntimeObjectDescriptor } from "#api/engine/snapshot/RuntimeObjectDescriptor";
type HydrateParams = {
    value: object;
    payload: unknown;
};
type Factory = {
    key: string;
    prototype?: object;
    allocate: () => object;
    hydrate: (params: HydrateParams) => void;
    describe: (value: object) => unknown;
};
type TrackParams = {
    value: object;
    key: string;
};
type HydrateObjectParams = HydrateParams & {
    key: string;
};
export declare class RuntimeObjectRegistry {
    #private;
    get snapshotsEnabled(): boolean;
    disableSnapshots(): void;
    registerFactory(factory: Factory): void;
    track({ value, key }: TrackParams): void;
    describe(value: object): RuntimeObjectDescriptor | undefined;
    allocate(key: string): object;
    hydrate({ value, key, payload }: HydrateObjectParams): void;
}
export {};
//# sourceMappingURL=RuntimeObjectRegistry.d.ts.map