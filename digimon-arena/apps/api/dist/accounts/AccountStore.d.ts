import type { TournamentStatus } from "@aegis/shared/tournaments/index";
import { TournamentRoundStartMode } from "@aegis/shared/tournaments/TournamentRoundStartMode";
import { TournamentSpectatorPolicy } from "@aegis/shared/tournaments/TournamentSpectatorPolicy";
import { TournamentCategory } from "@aegis/shared/tournaments/TournamentCategory";
import type { DeckFormat } from "@aegis/shared/deckFormat";
import type { DeckPerformanceRecord } from "@aegis/shared/decks/DeckPerformanceRecord";
import type { DeckHistoryDetails } from "@aegis/shared/decks/DeckHistoryDetails";
import type { SpectatorAccess } from "@aegis/shared/account/SpectatorAccess";
import type { AccountRole } from "@aegis/shared/account/AccountRole";
import type { UsedDeck } from "@aegis/shared/decks/UsedDeck";
import type { CardImageLanguage } from "@aegis/shared/cards/CardImageLanguage";
import type { AvatarChoice, AvatarSource, BanlistPolicy, DigimonWorldAvatarId, MatchHistoryRecord, MatchHistoryFilter, MatchHistorySummary, MatchWinRate, TournamentBanlistCard, TournamentRules, TournamentStructure } from "@aegis/shared";
import { Pool, type PoolClient, type PoolConfig } from "pg";
import type { BotExperimentRecord } from "#api/bot/experiment/BotExperimentRecord";
import { type Queryable } from "../db/migrator.js";
type MatchDeckParams = {
    accountId: string;
    matchId: string;
};
export type Account = {
    id: string;
    displayName: string;
    avatarUrl: string | null;
    avatarId: DigimonWorldAvatarId | null;
    avatarSource: AvatarSource;
    /** Present when the player uploaded their own picture; the public URL embeds it to bust caches. */
    avatarImageVersion: number | null;
    roles: AccountRole[];
    isAdmin: boolean;
};
export type Deck = {
    id: string;
    name: string;
    mainDeck: string[];
    eggDeck: string[];
    mainDeckArts?: string[];
    eggDeckArts?: string[];
    coverCardId?: string;
    /** A card sleeve id from the web client's catalog; the api stores it without interpreting it. */
    sleeveId?: string;
    /** The Digi-Egg deck's sleeve id, stored the same way as `sleeveId`. */
    eggSleeveId?: string;
    format?: import("@aegis/shared").DeckFormat;
    revision: number;
    updatedAt: number;
};
export type AccountPreferences = {
    cardImageLanguage?: CardImageLanguage;
    autoHatch?: boolean;
    groupIdenticalTamers?: boolean;
    darkMode?: boolean;
    locale?: string;
    sleeve?: string;
    eggSleeve?: string;
    deckShare?: number;
    deckView?: "grid" | "list";
    deckSort?: string;
    profileStats?: boolean;
    profileTrophies?: boolean;
    shareProfileStats?: boolean;
    shareDeckAfterMatch?: boolean;
    hideRankedDecks?: boolean;
    listLiveMatches?: boolean;
    spectatorAccess?: SpectatorAccess;
    hideIdentityFromSpectators?: boolean;
    favoriteDeckIds?: string[];
};
export type AuthSession = {
    id: string;
    account: Account;
    expiresAt: number;
};
export type RoomTicket = {
    account: Account;
    tournamentMatchId: string | null;
};
export type PlayerStats = {
    rankedWins: number;
    rankedLosses: number;
    rankedDraws: number;
    rankedDodges: number;
    tournamentWins: number;
    tournamentLosses: number;
    tournamentDraws: number;
    tournamentsPlayed: number;
    tournamentsWon: number;
};
export type DeckSnapshot = {
    deckId: string | null;
    deckName: string;
    mainDeck: string[];
    eggDeck: string[];
    mainDeckArts?: string[];
    eggDeckArts?: string[];
};
export type DeckStat = DeckSnapshot & {
    snapshotId: string;
    wins: number;
    losses: number;
    draws: number;
    matches: number;
};
export type MatchOutcomeSeat = "player0" | "player1" | "draw";
export type MatchRecord = MatchHistoryRecord;
export type StoredMatchRecord = MatchRecord & Partial<BotExperimentRecord> & {
    ownDeck?: UsedDeck;
    ownDeckId?: string | null;
    ownDeckName?: string;
    ownDeckKey?: string;
    ownDeckStartedAt?: number;
    opponentAccountId?: string;
    opponentDeck?: UsedDeck;
    opponentDeckOwnerAccountId?: string;
};
export type Tournament = {
    allowBetaCards: boolean;
    roundStartMode: TournamentRoundStartMode;
    category: TournamentCategory;
    format: DeckFormat;
    passwordProtected: boolean;
    discordAnnounce: boolean;
    spectatorPolicy: TournamentSpectatorPolicy;
    id: string;
    name: string;
    description: string;
    block: string;
    status: Exclude<TournamentStatus, "running"> | "in_progress";
    startsAt: number;
    maxPlayers: number;
    createdBy: string;
    winnerAccountId: string | null;
    winnerDisplayName: string | null;
    registrations: number;
    circuitId: string | null;
    autoStart: boolean;
} & TournamentProgram;
export type TournamentProgram = {
    structure: TournamentStructure;
    bestOf: 1 | 3;
    topCutEnabled: boolean;
    topCutSize: number | null;
    allowBots: boolean;
    randomBotStyles: boolean;
    rules: TournamentRules | null;
    banlistPolicy: BanlistPolicy;
    banlistCards: TournamentBanlistCard[];
};
export type CreateTournamentRecord = {
    allowBetaCards?: boolean;
    roundStartMode?: TournamentRoundStartMode;
    category?: TournamentCategory;
    format?: DeckFormat;
    passwordHash?: string | null;
    description?: string;
    name: string;
    block: string;
    startsAt: number;
    maxPlayers: number;
    id?: string;
    circuitId?: string;
    autoStart?: boolean;
    registrationClosesAt?: number;
    checkInOpensAt?: number;
    checkInClosesAt?: number;
} & Partial<Omit<TournamentProgram, "topCutSize">>;
export declare const LEGACY_TOURNAMENT_PROGRAM: Omit<TournamentProgram, "topCutSize">;
export type TournamentMatch = {
    id: string;
    round: number;
    position: number;
    player0AccountId: string | null;
    player1AccountId: string | null;
    winnerAccountId: string | null;
    status: "waiting" | "pending" | "finished" | "bye";
};
export type DiscordAvatarCheck = {
    accountId: string;
    discordUserId: string;
    previousCheckedAt: number | null;
};
export declare const MAX_SAVED_DECKS = 100;
export declare class DeckLimitError extends Error {
}
export declare class DisplayNameTakenError extends Error {
}
export declare class InvalidDisplayNameError extends Error {
}
export declare const ROOM_TICKET_LIFETIME_MS = 60000;
export declare const ROOM_TICKET_RETENTION_MS: number;
export declare class AccountStore {
    private lastMagicLinkCleanup;
    private lastRoomTicketCleanup;
    readonly pool: Pool;
    private ready;
    constructor(input?: Pool | PoolConfig | string);
    close(): Promise<void>;
    healthCheck(): Promise<boolean>;
    ensureReady(): Promise<void>;
    private transaction;
    accountForIdentity(provider: "discord" | "email", subject: string, displayName: string, avatarUrl?: string | null): Promise<Account>;
    issueSession(account: Account): Promise<AuthSession>;
    session(id: string | undefined): Promise<AuthSession | undefined>;
    /**
     * Claims Discord accounts whose avatar was never checked or was last checked before `staleBefore`.
     * Each claim stamps `avatar_checked_at` first, so concurrent API replicas never fetch the same account.
     */
    claimDiscordAvatarChecks({ staleBefore, limit, accountId, }: {
        staleBefore: number;
        limit: number;
        accountId?: string;
    }): Promise<DiscordAvatarCheck[]>;
    discordUserId(accountId: string): Promise<string | undefined>;
    releaseDiscordAvatarCheck(check: DiscordAvatarCheck): Promise<void>;
    setAvatarUrl(accountId: string, avatarUrl: string | null): Promise<void>;
    renewSession(session: AuthSession): Promise<AuthSession | undefined>;
    revokeSession(id: string | undefined): Promise<void>;
    createRoomTicket(accountId: string, tournamentMatchId?: string | null): Promise<string>;
    createTournamentMatchTicket(accountId: string, tournamentId: string, matchId: string): Promise<string | undefined>;
    getRoomTicketAccountId(token: unknown): Promise<string | undefined>;
    consumeRoomTicket(token: string | undefined): Promise<RoomTicket | undefined>;
    account(accountId: string): Promise<Account | undefined>;
    updateAvatar(accountId: string, avatarId: AvatarChoice): Promise<Account | undefined>;
    /**
     * Stores bytes that already passed `inspectAvatarImage`. The uploaded picture wins over a preset,
     * and the version bump retires every cached URL in one step.
     */
    setAvatarImage(accountId: string, image: {
        bytes: Buffer;
        contentType: string;
    }): Promise<Account | undefined>;
    clearAvatarImage(accountId: string): Promise<Account | undefined>;
    /** The public bytes of an uploaded picture, for the route that serves it. */
    avatarImage(accountId: string): Promise<{
        bytes: Buffer;
        contentType: string;
        version: number;
    } | undefined>;
    preferences(accountId: string): Promise<AccountPreferences>;
    /** Merges `changes` into the stored preferences, so a device only overwrites the keys it sends. */
    updatePreferences(accountId: string, changes: AccountPreferences): Promise<AccountPreferences>;
    updateDisplayName(accountId: string, input: string): Promise<Account | undefined>;
    /** Identity changes and registration names commit together, including avatar selection. */
    updateProfile(accountId: string, changes: {
        displayName: string;
        avatarId?: AvatarChoice;
    }): Promise<Account | undefined>;
    allowMagicLinkRequest({ ip, email, now, }: {
        ip: string;
        email: string;
        now?: number;
    }): Promise<boolean>;
    createMagicLink(email: string): Promise<{
        token: string;
        expiresAt: number;
    }>;
    reserveEmail(provider: string, day: string, limit: number): Promise<boolean>;
    exhaustEmail(provider: string, day: string, limit: number): Promise<void>;
    magicLinkIsLive(token: string): Promise<boolean>;
    consumeMagicLink(token: string): Promise<Account | undefined>;
    decks(accountId: string): Promise<Deck[]>;
    saveDeck(accountId: string, input: Omit<Deck, "id" | "revision" | "updatedAt"> & {
        id?: string;
    }): Promise<Deck>;
    deleteDeck(accountId: string, id: string): Promise<boolean>;
    /**
     * Records one authoritative result and the stats that follow from it.
     *
     * A bot opponent is written as the human in seat 0 and a NULL seat 1, flagged `opponentKind:
     * "bot"`. Those rows are history, not competitive record: `player_stats` is deliberately left
     * untouched for them, so a bot win never lands in a ranked or tournament counter. The flag is
     * what lets a reader tell "no bot matches" apart from "bot matches excluded".
     */
    recordMatch(input: {
        roomId: string;
        mode: "ranked" | "tournament";
        rankedPairId?: string;
        matchLogId?: string;
        format?: DeckFormat;
        playerAccountIds: [string, string | null];
        winnerAccountId?: string;
        outcome?: MatchOutcomeSeat;
        reason: string;
        opponentKind?: "human" | "bot";
        opponentDisplayName?: string | null;
        deckSnapshots?: [DeckSnapshot, DeckSnapshot];
    }, queryable?: PoolClient): Promise<boolean>;
    recordRankedDodge(roomId: string, accountId: string): Promise<boolean>;
    /**
     * The room's view of a finished game. It names the replay recording, so it replaces the entry
     * `recordMatch` may have written for the same room first; a second report from the room changes nothing.
     */
    recordRecentMatch(accountId: string, roomId: string, record: StoredMatchRecord): Promise<void>;
    /** One numbered page of the kept history, newest first, and how many matches the filter selects. */
    matchHistory(accountId: string, { page, limit, ...filter }: {
        page: number;
        limit: number;
    } & MatchHistoryFilter): Promise<{
        matches: Array<MatchRecord & {
            hasOpponentDeck: boolean;
            hasOwnDeck: boolean;
        }>;
        total: number;
        winRate: MatchWinRate;
        decks: Array<{
            id: string;
            name: string;
        }>;
        deckDetails?: DeckHistoryDetails;
        deckRecords?: DeckPerformanceRecord[];
        recentDeckResults?: Array<MatchHistoryRecord["result"]>;
        deckStats?: {
            total: MatchWinRate;
            sinceChange: MatchWinRate | null;
        };
    }>;
    getMatchOwnDeck({ accountId, matchId }: MatchDeckParams): Promise<UsedDeck | undefined>;
    getMatchOpponentDeck({ accountId, matchId }: MatchDeckParams): Promise<UsedDeck | undefined>;
    matchSummary(accountId: string): Promise<MatchHistorySummary>;
    profile(accountId: string): Promise<{
        stats: PlayerStats;
        summary: MatchHistorySummary;
        decks: DeckStat[];
    }>;
    createTournament(createdBy: string, record: CreateTournamentRecord): Promise<Tournament>;
    tournaments(): Promise<Tournament[]>;
    hasOpenTournamentCreatedBy(accountId: string): Promise<boolean>;
    tournament(id: string): Promise<Tournament | undefined>;
    private tournamentWinnerDisplayName;
    registerTournament(id: string, accountId: string): Promise<boolean>;
    setTournamentCategory(id: string, category: TournamentCategory): Promise<boolean>;
    setTournamentDiscordAnnounce(id: string, announce: boolean): Promise<boolean>;
    deleteTournament(id: string, organizerId: string, canDeleteAny?: boolean): Promise<"deleted" | "not_found" | "forbidden" | "already_started">;
    startTournament(id: string, organizerId: string): Promise<boolean>;
    tournamentMatches(id: string, q?: Queryable): Promise<TournamentMatch[]>;
    claimTournamentRoom(matchId: string, roomId: string): Promise<boolean>;
    releaseTournamentRoom(matchId: string, roomId: string): Promise<void>;
    private canRecordLegacyTournamentMatch;
    recordTournamentRoomDraw(matchId: string, roomId: string, ids: [string, string], reason: string, decks?: [DeckSnapshot, DeckSnapshot]): Promise<boolean>;
    recordTournamentRoomResult(matchId: string, roomId: string, ids: [string, string], winner: string | undefined, reason: string, decks?: [DeckSnapshot, DeckSnapshot]): Promise<boolean>;
    private advanceTournamentWinner;
    private uniqueName;
}
export {};
//# sourceMappingURL=AccountStore.d.ts.map