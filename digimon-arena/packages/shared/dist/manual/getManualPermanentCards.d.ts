import type { CardInstance } from "#shared/schema/CardInstance";
import type { Permanent } from "#shared/schema/Permanent";
import type { ManualLocation } from "#shared/manual/ManualCommand";
type Params = {
    permanent: Permanent;
    part: ManualLocation["part"];
};
export declare function getManualPermanentCards({ permanent, part }: Params): readonly CardInstance[];
export {};
//# sourceMappingURL=getManualPermanentCards.d.ts.map