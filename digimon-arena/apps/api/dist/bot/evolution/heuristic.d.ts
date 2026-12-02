import type { createHeuristicFeatureContext } from "#api/bot/evolution/createHeuristicFeatureContext";
import type { TrainingWindow } from "../training/policy.js";
import type { TrainingObservation } from "#api/bot/training/observation";
/** GEPA evolves data, never executable code. Guides come from these same rules. */
export declare const FEATURES: readonly ["bias", "baselineScore", "securityChecks", "readyAttackers", "ownHandCount", "opponentHandCount", "turn", "ownTrashCount", "opponentTrashCount", "cost", "handover", "attackPlayer", "lethal", "attackWinningBattle", "attackLosingBattle", "digivolve", "breedingGrowth", "levelGain", "dpGain", "playBody", "playTamer", "playOption", "opponentBodies", "hatch", "deploy", "sourceLevel", "sourceDp", "targetDp", "ownSecurity", "opponentSecurity", "block", "criticalBlock", "accept", "finish", "pass", "openingRookie", "activate", "sourceInHand", "sourceInTrash", "sourceOnBoard", "sourceOpponent", "sourceValue", "digiXros", "assembly", "dnaDigivolve", "appFusion", "link", "materials", "costUncertain", "freeActivation", "selectionGain", "selectionLoss", "selectionRookie", "selectionDuplicate", "selectionNoop", "decisionMemory", "decisionDraw", "decisionRecovery", "decisionRemoval", "decisionPlay", "decisionEvolution", "decisionUnsuspend", "decisionCost", "decisionUncertain", "paymentDraw", "paymentMemory", "paymentRecovery", "paymentCard", "paymentValue", "paymentStarter", "paymentDuplicate"];
export type Feature = (typeof FEATURES)[number];
export interface HeuristicRule {
    feature: Feature;
    weight: number;
    advice: string;
    when?: {
        kind?: string;
        sourceCardIds?: string[];
        ownBoard?: {
            cardIds: string[];
            suspended?: boolean;
            minimum?: number;
            maximum?: number;
        };
        ownHand?: {
            cardIds: string[];
            minimum?: number;
            maximum?: number;
        };
        minimum?: Partial<Record<Feature, number>>;
        maximum?: Partial<Record<Feature, number>>;
    };
}
export interface HeuristicProgram {
    schemaVersion: 1;
    basePolicy?: "projected-balanced";
    breedingDeployLevel?: number;
    preferBeneficialSelections?: boolean;
    preferFreeOptionSelections?: boolean;
    title: string;
    rules: HeuristicRule[];
}
export declare function parseHeuristic(value: unknown): HeuristicProgram;
export declare function actionFeatures(window: TrainingWindow, index: number, context?: ReturnType<typeof createHeuristicFeatureContext>): Record<Feature, number>;
export declare function actionCardId(window: TrainingWindow, index: number, context?: ReturnType<typeof createHeuristicFeatureContext>): string | undefined;
export declare function scoreHeuristicRules(program: HeuristicProgram, features: Record<Feature, number>, kind: string, sourceCardId?: string, observation?: TrainingObservation): {
    score: number;
    contributions: {
        feature: Feature;
        weight: number;
        advice: string;
        when?: {
            kind?: string;
            sourceCardIds?: string[];
            ownBoard?: {
                cardIds: string[];
                suspended?: boolean;
                minimum?: number;
                maximum?: number;
            };
            ownHand?: {
                cardIds: string[];
                minimum?: number;
                maximum?: number;
            };
            minimum?: Partial<Record<Feature, number>>;
            maximum?: Partial<Record<Feature, number>>;
        };
        value: number;
    }[];
};
export declare function rankHeuristic(program: HeuristicProgram, window: TrainingWindow): {
    score: number;
    contributions: {
        feature: Feature;
        weight: number;
        advice: string;
        when?: {
            kind?: string;
            sourceCardIds?: string[];
            ownBoard?: {
                cardIds: string[];
                suspended?: boolean;
                minimum?: number;
                maximum?: number;
            };
            ownHand?: {
                cardIds: string[];
                minimum?: number;
                maximum?: number;
            };
            minimum?: Partial<Record<Feature, number>>;
            maximum?: Partial<Record<Feature, number>>;
        };
        value: number;
    }[];
    index: number;
    secondaryScore: number;
}[];
/** Derive randomness from public information so prefix replay needs no private RNG snapshot. */
export declare function chooseHeuristic(program: HeuristicProgram, window: TrainingWindow, seed?: number): number;
export declare const SEED_HEURISTIC: HeuristicProgram;
//# sourceMappingURL=heuristic.d.ts.map