import { AsyncLocalStorage } from "node:async_hooks";
export declare const engineMutationClock: {
    version: number;
    foreignWrites: number;
    recomputesInFlight: number;
    recomputeScope: AsyncLocalStorage<true>;
};
//# sourceMappingURL=engineMutationClock.d.ts.map