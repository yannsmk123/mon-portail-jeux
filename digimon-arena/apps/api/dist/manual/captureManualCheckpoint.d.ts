import type { CardInstance } from "@aegis/shared/schema/CardInstance";
import type { GameState } from "@aegis/shared/schema/GameState";
import type { Permanent } from "@aegis/shared/schema/Permanent";
import type { CardZone } from "#api/engine/state/access";
export type ManualCheckpoint = ReturnType<typeof captureManualCheckpoint>;
type SavedZone = {
    zone: CardZone;
    cards: CardInstance[];
};
type Params = {
    state: GameState;
};
export declare function captureManualCheckpoint({ state }: Params): {
    turnSeat: import("@aegis/shared/schema/enums").Seat;
    isFirstPlayersFirstTurn: boolean;
    turnCount: number;
    memory: number;
    table: {
        revealedJson: string;
        turnPhase: import("@aegis/shared/schema/enums").Phase;
        canHatch: boolean;
        canMoveFromBreeding: boolean;
        combatStage: "attack" | "block" | "counter" | "none" | "resolution" | "security";
        attackerSeat: number;
        attackerPermanentId: string;
        attackTargetPermanentId: string;
        blockerPermanentId: string;
        signalSeat: number;
        signalPermanentId: string;
        signalInstanceId: string;
        signalCardId: string;
        signalArtId: string;
        signalTargetPermanentId: string;
        signalTargetSeat: number;
        signalRevision: number;
    };
    players: {
        player: import("@aegis/shared").PlayerState;
        zones: SavedZone[];
        battle: {
            permanent: Permanent;
            top: CardInstance;
            sources: CardInstance[];
            links: CardInstance[];
            dp: number;
            baseDP: number;
            suspended: boolean;
            inBreeding: boolean;
            marker: string;
            statuses: string[];
            securityAttack: number;
            securityAttackModifier: number;
            keywords: string[];
            grantedKeywords: string[];
            colors: string[];
        }[];
        breeding: {
            permanent: Permanent;
            top: CardInstance;
            sources: CardInstance[];
            links: CardInstance[];
            dp: number;
            baseDP: number;
            suspended: boolean;
            inBreeding: boolean;
            marker: string;
            statuses: string[];
            securityAttack: number;
            securityAttackModifier: number;
            keywords: string[];
            grantedKeywords: string[];
            colors: string[];
        } | undefined;
        faces: {
            card: CardInstance;
            faceUp: boolean;
        }[];
    }[];
};
export {};
//# sourceMappingURL=captureManualCheckpoint.d.ts.map