export function normalizeDeckGuide({ raw }) {
    return (raw
        ?.normalize("NFKC")
        .replace(/\r\n?/g, "\n")
        .replace(/[^\S\n]+$/gm, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim() || null);
}
//# sourceMappingURL=normalizeDeckGuide.js.map