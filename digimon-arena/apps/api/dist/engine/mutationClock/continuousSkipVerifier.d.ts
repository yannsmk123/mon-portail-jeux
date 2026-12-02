import type { GameEngine } from "#api/engine/GameEngine";
type Verify = (params: {
    engine: GameEngine;
    reuse: () => void;
    recompute: () => Promise<void>;
}) => Promise<void>;
export declare const continuousSkipVerifier: {
    verify: Verify | undefined;
};
export {};
//# sourceMappingURL=continuousSkipVerifier.d.ts.map