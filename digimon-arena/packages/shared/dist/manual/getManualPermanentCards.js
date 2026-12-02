export function getManualPermanentCards({ permanent, part }) {
    if (part === "source") {
        return permanent.stack;
    }
    if (part === "link") {
        return permanent.linked;
    }
    return [permanent.topCard];
}
//# sourceMappingURL=getManualPermanentCards.js.map