import { buildSpectatorReplayFile } from "#api/replays/buildSpectatorReplayFile";
import { ArraySchema } from "@colyseus/schema";
import { randomUUID } from "node:crypto";
import { constants, zstdCompressSync, zstdDecompressSync } from "node:zlib";
import { copyWithoutSharedBacking } from "#api/replays/copyWithoutSharedBacking";
import { REPLAY_FORMAT_VERSION, MAX_REPLAY_BYTES, } from "@aegis/shared";
// Leave room for the file envelope and metadata in the expanded import budget.
const MAX_RECORDING_BYTES = MAX_REPLAY_BYTES - 64 * 1024;
const MAX_FRAMES = 5000;
const FRAME_COMPRESSION = { params: { [constants.ZSTD_c_compressionLevel]: 1 } };
const UNRECORDED_STATE_FIELDS = new Set(["pendingDecision", "combatWindow"]);
const UNRECORDED_PLAYER_ZONES = new Set(["deck", "eggDeck", "security"]);
const schemaFieldsByConstructor = new WeakMap();
function schemaFieldsOf(schema) {
    const cached = schemaFieldsByConstructor.get(schema.constructor);
    if (cached !== undefined)
        return cached;
    const metadata = schema.constructor[Symbol.metadata];
    if (metadata === undefined)
        return undefined;
    const names = [];
    for (const key in metadata) {
        const field = metadata[key];
        if (typeof field === "object" && field.name !== undefined && !field.deprecated)
            names.push(field.name);
    }
    schemaFieldsByConstructor.set(schema.constructor, names);
    return names;
}
function plainJson(value) {
    if (value === null || typeof value !== "object")
        return value;
    if (value instanceof ArraySchema)
        return value.toArray().map(plainJson);
    if (schemaFieldsOf(value) !== undefined)
        return schemaJson(value, (_name, field) => plainJson(field));
    const serializable = value;
    return typeof serializable.toJSON === "function" ? serializable.toJSON() : value;
}
function schemaJson(schema, fieldJson) {
    const fields = schemaFieldsOf(schema);
    if (fields === undefined)
        throw new Error("Replay recording expects a Colyseus schema");
    const json = {};
    for (const name of fields) {
        const value = schema[name];
        if (value !== null && value !== undefined)
            json[name] = fieldJson(name, value);
    }
    return json;
}
function stateJsonWithoutHiddenZones(state) {
    return schemaJson(state, (name, value) => {
        if (UNRECORDED_STATE_FIELDS.has(name))
            return undefined;
        if (name !== "players")
            return plainJson(value);
        return Array.from(value, (player) => schemaJson(player, (zone, cards) => (UNRECORDED_PLAYER_ZONES.has(zone) ? [] : plainJson(cards))));
    });
}
/** Deck order and facedown identities never belong in a replay, even after a game. */
export function recordingState(state) {
    const copy = stateJsonWithoutHiddenZones(state);
    copy.roomCode = "";
    copy.spectatorCode = "";
    copy.pendingDecision = undefined;
    copy.combatWindow = undefined;
    copy.series.nextRoomId = "";
    for (const player of copy.players) {
        player.sessionId = `replay-seat-${player.seat}`;
        player.manualInspectionJson = "[]";
        player.deck = [];
        player.eggDeck = [];
        player.security = [];
        for (const card of player.securityView) {
            if (!card.faceUp) {
                card.cardId = "";
                card.artId = "";
            }
        }
        const redact = (card) => {
            if (!card.faceUp) {
                card.cardId = "";
                card.artId = "";
                card.activatableEffectsJson = "";
                card.trashOriginCardId = "";
                card.digivolveRoutes = [];
                card.dnaDigivolveRoutes = [];
                card.appFusionRoutes = [];
            }
        };
        if (player.resolvingOption)
            redact(player.resolvingOption);
        for (const card of player.trash)
            redact(card);
        for (const card of player.delayZone)
            redact(card);
        for (const permanent of [...player.battleArea, ...(player.breeding ? [player.breeding] : [])]) {
            redact(permanent.topCard);
            for (const card of permanent.stack)
                redact(card);
            for (const card of permanent.linked)
                redact(card);
        }
    }
    return copy;
}
/** Only shared, broadcast events enter here. Resyncs and rejections are excluded by the room. */
export function recordingEvents(events) {
    return events
        .filter((event) => event.kind !== "finalReveal")
        .map((event) => structuredClone(event.kind === "counterWindowOpened" ? { ...event, eligibleCounters: [] } : event));
}
export class ReplayRecording {
    constructor(startedAt = Date.now()) {
        this.startedAt = startedAt;
        this.id = randomUUID();
        this.compressedFrames = [];
        this.lastAtMs = 0;
        this.bytes = 0;
        this.overflow = false;
    }
    /** Captures at the closed rules batch, after mutations, with no dependency on patch ticks. */
    capture(state, events, now = Date.now()) {
        if (this.overflow || this.ending)
            return;
        const atMs = Math.max(this.lastAtMs, now - this.startedAt);
        const recorded = recordingState(state);
        const frame = Buffer.from(JSON.stringify({ atMs, state: recorded, events: recordingEvents(events) }));
        this.bytes += frame.length;
        if (this.bytes > MAX_RECORDING_BYTES || this.compressedFrames.length >= MAX_FRAMES) {
            this.compressedFrames = [];
            this.previousFrame = undefined;
            this.overflow = true;
            return;
        }
        this.compressedFrames.push(copyWithoutSharedBacking(zstdCompressSync(frame, this.previousFrame ? { ...FRAME_COMPRESSION, dictionary: this.previousFrame } : FRAME_COMPRESSION)));
        this.previousFrame = frame;
        this.lastAtMs = atMs;
        if (!state.gameOver)
            return;
        this.previousFrame = undefined;
        this.ending = {
            players: [recorded.players[0].displayName, recorded.players[1].displayName],
            winnerSeat: recorded.winnerSeat,
        };
    }
    complete(mode, finishedAt = Date.now()) {
        const summary = this.summary(mode, finishedAt);
        if (!summary)
            return undefined;
        return {
            ...summary,
            version: REPLAY_FORMAT_VERSION,
            frames: this.frames,
            viewerSeat: 0,
            visibleHandSeats: [],
            format: "aegis-replay",
        };
    }
    participantFile(mode, seat, finishedAt = Date.now(), decks) {
        const summary = this.summary(mode, finishedAt);
        if (!summary)
            return undefined;
        if (decks) {
            summary.deckIcons = decks.map((deck) => deck?.mainDeck.at(-1) ?? null);
        }
        const envelope = JSON.stringify({
            ...summary,
            ...(decks ? { decks } : {}),
            version: REPLAY_FORMAT_VERSION,
            viewerSeat: seat,
            visibleHandSeats: [0, 1],
            format: "aegis-replay",
        });
        return { summary, json: `{"frames":[${this.serializedFrames().join(",")}],${envelope.slice(1)}` };
    }
    spectatorFile({ mode, hiddenIdentities, decks, finishedAt = Date.now(), }) {
        const replay = this.complete(mode, finishedAt);
        if (replay && decks) {
            replay.decks = decks;
            replay.deckIcons = decks.map((deck) => deck?.mainDeck.at(-1) ?? null);
        }
        return replay
            ? buildSpectatorReplayFile({ replay, hiddenIdentities, sharedDeckSeats: decks?.map(Boolean) })
            : undefined;
    }
    get exceededLimit() {
        return this.overflow;
    }
    get frameCount() {
        return this.compressedFrames.length;
    }
    get frames() {
        return this.serializedFrames().map((frame) => JSON.parse(frame));
    }
    serializedFrames() {
        const cached = this.decompressedFrames?.deref();
        if (cached !== undefined && cached.frameCount === this.compressedFrames.length)
            return cached.frames;
        let previous;
        const frames = this.compressedFrames.map((compressed) => {
            previous = zstdDecompressSync(compressed, previous ? { dictionary: previous } : {});
            return previous.toString();
        });
        this.decompressedFrames = new WeakRef({ frameCount: frames.length, frames });
        return frames;
    }
    summary(mode, finishedAt) {
        if (!this.ending)
            return undefined;
        return {
            id: this.id,
            players: this.ending.players,
            mode,
            startedAt: this.startedAt,
            finishedAt: Math.max(this.startedAt, finishedAt),
            winnerSeat: this.ending.winnerSeat,
            frameCount: this.compressedFrames.length,
        };
    }
}
/** Completed participant replays expose both recorded hands, never live-game hidden state. */
export function projectReplay(replay, seat) {
    if (!replay.frames.at(-1)?.state.gameOver)
        throw new Error("Only completed games can expose replay hands");
    replay.visibleHandSeats = [0, 1];
    replay.viewerSeat = seat;
    return replay;
}
