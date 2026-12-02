const SEASON_FORMATS = {
    1: ["standard"],
};
export function getRankedSeasonFormats({ seasonId }) {
    return [...(SEASON_FORMATS[seasonId] ?? [])];
}
