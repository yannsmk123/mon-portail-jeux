import type { MatchReplay } from "@aegis/shared/replays";
import type { ParticipantReplayFile } from "#api/replays/recording";
type BuildSpectatorReplayFileParams = {
    replay: MatchReplay;
    hiddenIdentities: readonly boolean[];
    sharedDeckSeats?: readonly boolean[];
};
export declare function buildSpectatorReplayFile({ replay, hiddenIdentities, sharedDeckSeats, }: BuildSpectatorReplayFileParams): ParticipantReplayFile;
export {};
//# sourceMappingURL=buildSpectatorReplayFile.d.ts.map