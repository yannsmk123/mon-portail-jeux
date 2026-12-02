import { ResolutionCandidateKind } from "#api/engine/effects/resolution/ResolutionCandidateKind";
import { EngineRuntimeCallbackKind } from "#api/engine/snapshot/context/EngineRuntimeCallbackKind";
export function createResolutionCandidateReader({ engine, scope = { kind: ResolutionCandidateKind.ALL.value }, permanent, transientCandidates, }) {
    const payload = { scope, permanent, transientCandidates };
    return engine.runtimeCallbacks.create({ key: EngineRuntimeCallbackKind.RESOLUTION_CANDIDATES.value, payload });
}
