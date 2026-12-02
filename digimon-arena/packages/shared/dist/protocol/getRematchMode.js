import { RematchMode } from "#shared/protocol/RematchMode";
export function getRematchMode({ mode }) {
    return Object.values(RematchMode).find((entry) => entry.value === mode)?.value ?? RematchMode.NEW_SERIES.value;
}
//# sourceMappingURL=getRematchMode.js.map