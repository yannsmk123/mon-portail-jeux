import type { ServerEvent } from "@aegis/shared";
export type PresentationAnomalyKind = "effect-not-resolved" | "effect-resolved-without-trigger" | "security-check-not-closed" | "security-check-closed-without-reveal";
export interface PresentationRisk {
    kind: "high-visual-event-density";
    eventIndex: number;
    message: string;
}
export interface PresentationAnomaly {
    kind: PresentationAnomalyKind;
    eventIndex: number;
    message: string;
}
export interface PresentationAnalysis {
    anomalies: PresentationAnomaly[];
    risks: PresentationRisk[];
    eventCount: number;
    maximumVisualEventsPerPhase: number;
}
export interface PresentationOracleOptions {
    /** Maximum consecutive presentation moments before the stream is considered risky. */
    maximumBurst?: number;
}
/**
 * Checks the public server stream for contracts the animation queue relies on. It deliberately
 * consumes only `ServerEvent`: a failing bot seed can therefore be replayed without a browser or
 * private player state, then promoted to visual validation after it has been reduced.
 */
export declare function analyzePresentationEvents(events: readonly ServerEvent[], options?: PresentationOracleOptions): PresentationAnalysis;
//# sourceMappingURL=presentationOracle.d.ts.map