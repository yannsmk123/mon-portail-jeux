import { RematchMode } from "#shared/protocol/RematchMode";
import { getRematchMode } from "#shared/protocol/getRematchMode";
export function getRematchModeEntry({ mode }) {
    const value = getRematchMode({ mode });
    return Object.values(RematchMode).find((entry) => entry.value === value) ?? RematchMode.NEW_SERIES;
}
//# sourceMappingURL=getRematchModeEntry.js.map