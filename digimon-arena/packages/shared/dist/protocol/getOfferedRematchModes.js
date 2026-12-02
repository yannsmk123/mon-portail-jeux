import { RematchMode } from "#shared/protocol/RematchMode";
export function getOfferedRematchModes({ afterSeries }) {
    return Object.values(RematchMode)
        .filter((entry) => !afterSeries || entry.offeredAfterSeries)
        .map((entry) => entry.value);
}
//# sourceMappingURL=getOfferedRematchModes.js.map