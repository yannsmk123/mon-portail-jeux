import type { CompiledCard } from "@aegis/shared/effects/ir/card";
type CardParams = {
    compiled: CompiledCard;
};
declare class Registry {
    #private;
    markImmutable({ compiled }: CardParams): void;
    get({ compiled }: CardParams): string | undefined;
}
export declare const registeredCompiledCardFingerprints: Registry;
export {};
//# sourceMappingURL=RegisteredCompiledCardFingerprints.d.ts.map