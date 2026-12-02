import type { Intent } from "@aegis/shared";
export interface OfferedTriggerKeys {
    decisionId: string;
    triggerKeys?: readonly string[];
}
export declare function translateLegacySubTriggerKeys(intent: Intent, offered: OfferedTriggerKeys | undefined): Intent;
//# sourceMappingURL=translateLegacySubTriggerKeys.d.ts.map