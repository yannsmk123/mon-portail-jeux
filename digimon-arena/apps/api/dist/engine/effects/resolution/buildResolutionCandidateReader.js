import { ResolutionCandidateKind } from "#api/engine/effects/resolution/ResolutionCandidateKind";
import { candidateSourceLocation, collectPermanentInstances, instancesById, listCandidateInstances, } from "#api/engine/gameEngine/ruleProcess";
export function buildResolutionCandidateReader({ engine, payload }) {
    const scope = payload.scope;
    if (scope.kind === ResolutionCandidateKind.PERMANENT.value && scope.resident && payload.permanent === undefined) {
        payload.permanent = engine.access.permanentById(scope.permanentId);
        if (payload.permanent === undefined) {
            throw new Error("Resolution candidate permanent is missing from destination state");
        }
    }
    const capturedPermanent = payload.permanent;
    const readLive = () => {
        switch (scope.kind) {
            case ResolutionCandidateKind.ALL.value:
                return listCandidateInstances(engine);
            case ResolutionCandidateKind.NONE.value:
                return [];
            case ResolutionCandidateKind.INSTANCES.value:
                return instancesById(engine, scope.instanceIds);
            case ResolutionCandidateKind.BOUNDARY.value:
                return instancesById(engine, [...scope.locations.keys()]).filter((instance) => candidateSourceLocation(engine, instance.instanceId) === scope.locations.get(instance.instanceId));
            case ResolutionCandidateKind.PERMANENT.value: {
                if (capturedPermanent === undefined || engine.access.permanentById(scope.permanentId) !== capturedPermanent) {
                    return [];
                }
                const candidates = [];
                collectPermanentInstances(engine, capturedPermanent, candidates);
                const wanted = new Set(scope.instanceIds);
                return candidates.filter((instance) => wanted.has(instance.instanceId));
            }
        }
    };
    const transientCandidates = payload.transientCandidates;
    if (transientCandidates === undefined) {
        return readLive;
    }
    return () => {
        const candidates = new Map(readLive().map((instance) => [instance.instanceId, instance]));
        for (const instance of transientCandidates) {
            candidates.set(instance.instanceId, instance);
        }
        return [...candidates.values()];
    };
}
