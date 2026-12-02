import type { CardInstance, Seat } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * The watcher events for cards an effect or a Barrier cost moved from `seat`'s security stack
 * to trash. Shared by the security-trash verb and the generic trash verb, which reaches
 * security when a card trashes itself from there as a cost (ST22-10).
 */
export declare function fireSecurityTrashedEvents(engine: PrimitivesContext["engine"], seat: Seat, moved: readonly CardInstance[], removedByEffect: boolean): Promise<void>;
//# sourceMappingURL=securityTrashedEvents.d.ts.map