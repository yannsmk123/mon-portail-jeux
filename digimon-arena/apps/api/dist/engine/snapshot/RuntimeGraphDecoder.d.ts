import type { RuntimeGraphDecodeParams } from "#api/engine/snapshot/RuntimeGraphDecodeParams";
import type { RuntimeGraphPorts } from "#api/engine/snapshot/RuntimeGraphPorts";
type FieldParams = {
    key: string;
};
export declare class RuntimeGraphDecoder {
    #private;
    constructor({ snapshot, createCallback, objects, references, seeds }: RuntimeGraphDecodeParams);
    decodeRoot(): unknown;
    decodeRootField({ key }: FieldParams): unknown;
    decodedEntries(): [number, unknown][];
    bindRuntimePorts(ports: RuntimeGraphPorts): void;
}
export {};
//# sourceMappingURL=RuntimeGraphDecoder.d.ts.map