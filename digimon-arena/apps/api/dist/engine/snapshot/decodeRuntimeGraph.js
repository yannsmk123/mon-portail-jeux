import { RuntimeGraphDecoder } from "#api/engine/snapshot/RuntimeGraphDecoder";
export function decodeRuntimeGraph(params) {
    return new RuntimeGraphDecoder(params).decodeRoot();
}
