export function emitKeywordDeletionPrevented(engine, { keyword, saved, paid }) {
    engine.hooks.emit({
        kind: "deletionPrevented",
        keyword,
        seat: saved.controllerSeat,
        permanentId: saved.permanentId,
        ...(saved.topCard === undefined ? {} : { cardId: saved.topCard.cardId }),
        ...(paid === undefined ? {} : { paidPermanentId: paid.permanentId }),
        ...(paid?.topCard === undefined ? {} : { paidCardId: paid.topCard.cardId }),
    });
}
