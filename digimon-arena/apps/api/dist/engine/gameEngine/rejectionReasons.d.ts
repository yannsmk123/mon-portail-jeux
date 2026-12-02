import type { RejectReason } from "@aegis/shared";
import type { BreedingRejection } from "../actions/breeding.js";
import type { AssemblyRejection, DigiXrosRejection, DigivolveRejection, DnaDigivolveRejection, LinkCardRejection, PlayCardRejection } from "../actions/index.js";
/** Map play-card internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapPlayCardReason(reason: PlayCardRejection): RejectReason;
/** Map DigiXros internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapDigiXrosReason(reason: DigiXrosRejection): RejectReason;
/** Map Assembly internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapAssemblyReason(reason: AssemblyRejection): RejectReason;
/** Map breeding internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapBreedingReason(reason: BreedingRejection): RejectReason;
/** Map digivolve internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapDigivolveReason(reason: DigivolveRejection): RejectReason;
/** Map dnaDigivolve internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapDnaDigivolveReason(reason: DnaDigivolveRejection): RejectReason;
/** Map linkCard internal rejection reasons to client-surfaceable RejectReason codes. */
export declare function mapLinkReason(reason: LinkCardRejection): RejectReason;
//# sourceMappingURL=rejectionReasons.d.ts.map