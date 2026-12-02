import type { Seat } from "@aegis/shared/schema/enums";
import type { MemoryPort } from "#api/engine/effects/verbs/types";
type Params = {
    memory: MemoryPort;
    seat: Seat;
    amount: number;
};
export declare function createDelayedMemoryBody({ memory, seat, amount }: Params): () => Promise<void>;
export {};
//# sourceMappingURL=createDelayedMemoryBody.d.ts.map