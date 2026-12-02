import type { TriggerInfo } from "#api/engine/effects/context/triggers";
export declare class MatchedTriggerHistory {
    #private;
    has(event: TriggerInfo): boolean;
    add(event: TriggerInfo): void;
    snapshot(): TriggerInfo[];
    restore(value: unknown): void;
}
//# sourceMappingURL=MatchedTriggerHistory.d.ts.map