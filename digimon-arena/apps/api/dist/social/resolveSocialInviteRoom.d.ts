export declare function resolveSocialInviteRoom(code: string): Promise<{
    unlimited: boolean;
    format: import("@aegis/shared").DeckFormat;
    gameMode?: import("@aegis/shared/manual/GameMode").GameMode;
    turnOrder: import("@aegis/shared/protocol/PrivateTurnOrder").PrivateTurnOrder;
    hostAccountId?: string;
    waiting: boolean;
} | undefined>;
//# sourceMappingURL=resolveSocialInviteRoom.d.ts.map