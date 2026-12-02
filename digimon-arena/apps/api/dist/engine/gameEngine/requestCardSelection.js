export async function requestCardSelection(engine, { seat, candidateInstanceIds, min, max, promptText, source, selectionGoal, declinesCost }) {
    const response = await engine.decisions.request({
        seat,
        kind: "selectCards",
        promptText,
        ...source,
        options: {
            candidateInstanceIds,
            min,
            max,
            ...(selectionGoal === undefined ? {} : { selectionGoal }),
            ...(declinesCost === true ? { declinesCost } : {}),
            affectedPermanentIds: [source.sourcePermanentId],
        },
    });
    return response.kind === "selectCards" ? response.instanceIds : [];
}
