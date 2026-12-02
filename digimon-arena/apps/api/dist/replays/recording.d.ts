import type { ReplayDecks } from "@aegis/shared/replays/ReplayDeck";
import { type GameState, type MatchReplay, type ReplaySummary, type Seat, type SequencedServerEvent } from "@aegis/shared";
/** Deck order and facedown identities never belong in a replay, even after a game. */
export declare function recordingState(state: GameState): GameState;
/** Only shared, broadcast events enter here. Resyncs and rejections are excluded by the room. */
export declare function recordingEvents(events: readonly SequencedServerEvent[]): SequencedServerEvent[];
export interface ParticipantReplayFile {
    summary: ReplaySummary;
    json: string;
}
type SpectatorFileParams = {
    mode: ReplaySummary["mode"];
    hiddenIdentities: readonly boolean[];
    decks?: ReplayDecks;
    finishedAt?: number;
};
export declare class ReplayRecording {
    readonly startedAt: number;
    readonly id: `${string}-${string}-${string}-${string}-${string}`;
    private compressedFrames;
    private previousFrame?;
    private lastAtMs;
    private bytes;
    private overflow;
    private ending?;
    private decompressedFrames?;
    constructor(startedAt?: number);
    /** Captures at the closed rules batch, after mutations, with no dependency on patch ticks. */
    capture(state: GameState, events: readonly SequencedServerEvent[], now?: number): void;
    complete(mode: ReplaySummary["mode"], finishedAt?: number): MatchReplay | undefined;
    participantFile(mode: ReplaySummary["mode"], seat: Seat, finishedAt?: number, decks?: ReplayDecks): ParticipantReplayFile | undefined;
    spectatorFile({ mode, hiddenIdentities, decks, finishedAt, }: SpectatorFileParams): ParticipantReplayFile | undefined;
    get exceededLimit(): boolean;
    get frameCount(): number;
    private get frames();
    private serializedFrames;
    private summary;
}
/** Completed participant replays expose both recorded hands, never live-game hidden state. */
export declare function projectReplay(replay: MatchReplay, seat: Seat): MatchReplay;
export {};
//# sourceMappingURL=recording.d.ts.map