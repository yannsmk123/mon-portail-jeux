import type { CompiledNodeReference } from "#api/engine/effects/interpreter/snapshot/CompiledNodeReference";
type RegisterParams = {
    cardId: string;
    rootKey: string;
    root: object;
    index?: boolean;
};
type MaterializerParams = {
    cardId: string;
    materialize: (rootKey: string) => void;
};
export declare class CompiledNodeRegistry {
    #private;
    resetCard(cardId: string): void;
    setMaterializer({ cardId, materialize }: MaterializerParams): void;
    registerRoot({ cardId, rootKey, root, index }: RegisterParams): void;
    describe(value: object): CompiledNodeReference | undefined;
    beginDecode(): void;
    resolve(reference: CompiledNodeReference): object;
    private getRoot;
    private indexRoot;
}
export {};
//# sourceMappingURL=CompiledNodeRegistry.d.ts.map