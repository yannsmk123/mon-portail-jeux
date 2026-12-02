import type { GameState, SequencedServerEvent } from "@aegis/shared";
import type { DecisionRequest } from "@aegis/shared/protocol/events";
export declare function createLibraryKnowledgeTracker(): {
    observeBatch: (state: GameState, events: readonly SequencedServerEvent[]) => void;
    observeDecision: (request: DecisionRequest) => void;
    getKnowledge: (state: GameState) => string | undefined;
};
//# sourceMappingURL=createLibraryKnowledgeTracker.d.ts.map