import type { TrainingWindow } from "#api/bot/training/policy";
import type { ObservedCard, ObservedPermanent } from "#api/bot/training/observation";
export declare function createHeuristicFeatureContext(window: TrainingWindow): {
    own: {
        seat: import("@aegis/shared").Seat;
        handCount: number;
        deckCount: number;
        eggDeckCount: number;
        securityCount: number;
        hand: ObservedCard[];
        trash: ObservedCard[];
        delay: ObservedCard[];
        faceUpSecurity: ObservedCard[];
        board: ObservedPermanent[];
        breeding?: ObservedPermanent;
    };
    enemy: {
        seat: import("@aegis/shared").Seat;
        handCount: number;
        deckCount: number;
        eggDeckCount: number;
        securityCount: number;
        hand: ObservedCard[];
        trash: ObservedCard[];
        delay: ObservedCard[];
        faceUpSecurity: ObservedCard[];
        board: ObservedPermanent[];
        breeding?: ObservedPermanent;
    };
    sources: Map<string | undefined, ObservedPermanent>;
    targets: Map<string | undefined, ObservedPermanent>;
    cards: Map<string | undefined, ObservedCard>;
    permanentCards: Map<string | undefined, string | undefined>;
    ownHand: Set<string | undefined>;
    trash: Set<string | undefined>;
    enemySources: Set<string | undefined>;
    zeroFeatures: Readonly<Record<"accept" | "activate" | "appFusion" | "assembly" | "attackLosingBattle" | "attackPlayer" | "attackWinningBattle" | "baselineScore" | "bias" | "block" | "breedingGrowth" | "cost" | "costUncertain" | "criticalBlock" | "decisionCost" | "decisionDraw" | "decisionEvolution" | "decisionMemory" | "decisionPlay" | "decisionRecovery" | "decisionRemoval" | "decisionUncertain" | "decisionUnsuspend" | "deploy" | "digiXros" | "digivolve" | "dnaDigivolve" | "dpGain" | "finish" | "freeActivation" | "handover" | "hatch" | "lethal" | "levelGain" | "link" | "materials" | "openingRookie" | "opponentBodies" | "opponentHandCount" | "opponentSecurity" | "opponentTrashCount" | "ownHandCount" | "ownSecurity" | "ownTrashCount" | "pass" | "paymentCard" | "paymentDraw" | "paymentDuplicate" | "paymentMemory" | "paymentRecovery" | "paymentStarter" | "paymentValue" | "playBody" | "playOption" | "playTamer" | "readyAttackers" | "securityChecks" | "selectionDuplicate" | "selectionGain" | "selectionLoss" | "selectionNoop" | "selectionRookie" | "sourceDp" | "sourceInHand" | "sourceInTrash" | "sourceLevel" | "sourceOnBoard" | "sourceOpponent" | "sourceValue" | "targetDp" | "turn", number>>;
};
//# sourceMappingURL=createHeuristicFeatureContext.d.ts.map