import { swissRoundCount, topCutSize } from "@aegis/shared";
import { playsScoredRounds } from "@aegis/shared/tournaments/playsScoredRounds";
import { roundRobinRoundCount } from "@aegis/shared/tournaments/roundRobinRoundCount";
export function freezeStructure(confirmedParticipants, input) {
    const participants = Math.max(0, Math.trunc(confirmedParticipants));
    if (!playsScoredRounds(input.structure))
        return { swissRounds: null, topCutSize: null };
    const rounds = input.structure === "round_robin"
        ? roundRobinRoundCount(participants)
        : (input.rounds ?? swissRoundCount(participants));
    return {
        swissRounds: rounds,
        topCutSize: input.topCut ? fitTopCut(participants, input.topCutSize ?? null) : null,
    };
}
function fitTopCut(participants, chosen) {
    if (chosen === null)
        return topCutSize(participants);
    let size = chosen;
    while (size > participants)
        size /= 2;
    return size >= 2 ? size : 0;
}
/**
 * What the creation form shows before anyone has registered: the cut the current field would
 * produce. `null` means no cut applies at all — a plain bracket, or the flag switched off — while
 * `0` means the flag is on but the field is too small to cut. Only `0` should raise the UI warning;
 * warning on a plain bracket would be nonsense.
 */
export function estimatedTopCutSize(confirmedParticipants, input) {
    return freezeStructure(confirmedParticipants, input).topCutSize;
}
