import { matchMaker } from "colyseus";
import { deckFormat } from "@aegis/shared/deckFormat";
import { matchBestOf } from "@aegis/shared/matchFormat";
import { MatchQueue } from "@aegis/shared/matchmaking/MatchQueue";
import { MATCH_QUEUE_COUNTS_PATH, } from "@aegis/shared/matchmaking/MatchQueueCounts";
import { MATCH_QUEUE_WAITING_LIMIT } from "@aegis/shared/matchmaking/MatchQueueWaitingPlayer";
import { getMatchQueueKey } from "@aegis/shared/matchmaking/getMatchQueueKey";
import { ROOM_TYPE, ROOM_TYPE_BETA, ROOM_TYPE_MANUAL, ROOM_TYPE_UNLIMITED } from "@aegis/shared/protocol/messages";
const MATCH_QUEUE_COUNTS_CACHE_MILLISECONDS = 5_000;
const QUEUE_BY_ROOM_TYPE = new Map([
    [ROOM_TYPE, MatchQueue.CASUAL.value],
    [ROOM_TYPE_UNLIMITED, MatchQueue.UNLIMITED.value],
    [ROOM_TYPE_BETA, MatchQueue.BETA.value],
    [ROOM_TYPE_MANUAL, MatchQueue.MANUAL.value],
]);
function isWaitingForOpponent(listing) {
    return listing.locked !== true && listing.private !== true && listing.clients === 1;
}
function getWaitingRoomSelection({ metadata = {} }, queue) {
    return {
        queue,
        format: deckFormat(metadata.format, metadata.unlimited === true),
        matchTimer: metadata.matchTimer === true,
        bestOf: matchBestOf(metadata.bestOf),
        allowRollback: metadata.allowRollback === true,
    };
}
function getCreatedAt({ createdAt }) {
    if (createdAt === undefined) {
        return undefined;
    }
    const time = new Date(createdAt).getTime();
    return Number.isFinite(time) ? time : undefined;
}
function getRankedBucket({ format, searching }) {
    return {
        queue: MatchQueue.RANKED.value,
        format,
        matchTimer: true,
        bestOf: 1,
        allowRollback: false,
        searching,
    };
}
async function countRankedBuckets(countRankedSearchers) {
    if (!countRankedSearchers) {
        return [];
    }
    try {
        return (await countRankedSearchers()).filter(({ searching }) => searching > 0).map(getRankedBucket);
    }
    catch {
        return [];
    }
}
async function readMatchQueues(countRankedSearchers) {
    const [listings, rankedBuckets] = await Promise.all([
        matchMaker.query({}),
        countRankedBuckets(countRankedSearchers),
    ]);
    const buckets = new Map();
    const waiting = [];
    for (const listing of listings) {
        const queue = QUEUE_BY_ROOM_TYPE.get(listing.name);
        if (!queue || !isWaitingForOpponent(listing)) {
            continue;
        }
        const selection = getWaitingRoomSelection(listing, queue);
        const key = getMatchQueueKey(selection);
        const existing = buckets.get(key);
        buckets.set(key, { ...selection, searching: (existing?.searching ?? 0) + 1 });
        const waitingSince = getCreatedAt(listing);
        if (waitingSince !== undefined) {
            waiting.push({ ...selection, waitingSince });
        }
    }
    waiting.sort((first, second) => first.waitingSince - second.waitingSince);
    return { buckets: [...buckets.values(), ...rankedBuckets], waiting: waiting.slice(0, MATCH_QUEUE_WAITING_LIMIT) };
}
function toMatchQueueCounts({ buckets, waiting }, now) {
    return {
        buckets,
        waiting: waiting.map(({ waitingSince, ...selection }) => ({
            ...selection,
            waitingSeconds: Math.max(0, Math.floor((now - waitingSince) / 1_000)),
        })),
    };
}
export function installMatchQueueRoutes({ app, countRankedSearchers, now = Date.now }) {
    let cached;
    function getSnapshot() {
        if (cached && cached.expiresAt > now()) {
            return cached.snapshot;
        }
        const snapshot = readMatchQueues(countRankedSearchers);
        cached = { expiresAt: now() + MATCH_QUEUE_COUNTS_CACHE_MILLISECONDS, snapshot };
        snapshot.catch(() => {
            if (cached?.snapshot === snapshot) {
                cached = undefined;
            }
        });
        return snapshot;
    }
    app.get(MATCH_QUEUE_COUNTS_PATH, async (_req, res) => {
        try {
            res.json(toMatchQueueCounts(await getSnapshot(), now()));
        }
        catch {
            res.status(503).json({ error: "Queue counts are unavailable" });
        }
    });
}
