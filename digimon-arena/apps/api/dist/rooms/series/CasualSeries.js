import { randomBytes, randomUUID } from "node:crypto";
import { getRematchModeEntry } from "@aegis/shared/protocol/getRematchModeEntry";
import { SERIES_DECK_SELECTION_SECONDS, SERIES_NEXT_GAME_JOIN_SECONDS, SERIES_TURN_ORDER_SECONDS, } from "@aegis/shared";
import { seriesDirectory } from "./SeriesDirectory.js";
import { seriesVerdict, turnOrderChooser, winsOf } from "./seriesRules.js";
const OTHER = (seat) => (1 - seat);
/**
 * One game's share of a casual best-of-three, owned by that game's room.
 *
 * The room still runs exactly one game. This object scores it, runs the loser's turn-order
 * choice, opens the next room, and decides when a departure forfeits the whole series. Everything
 * the players see is mirrored into `state.series`; the record in the {@link seriesDirectory} is
 * how the next room, possibly on another process, picks the series up.
 */
export class CasualSeries {
    constructor(port, record, id, settings, results) {
        this.port = port;
        this.record = record;
        this.id = id;
        this.settings = settings;
        this.results = results;
        this.arrived = new Set();
        this.continued = false;
        const series = port.state.series;
        series.bestOf = settings.bestOf;
        series.gameNumber = results.length + 1;
        series.results.push(...results);
        series.wins0 = winsOf(results, 0);
        series.wins1 = winsOf(results, 1);
    }
    /** Game 1. Nothing is stored until the game ends, because only then are both seats known. */
    static begin(port, settings) {
        return new CasualSeries(port, undefined, randomUUID(), settings, []);
    }
    /**
     * The record behind a create request for a later game. Checked before the room builds anything,
     * so a forged or stale request leaves nothing behind; `undefined` refuses it.
     */
    static async loadContinuation(roomName, options) {
        if (typeof options.seriesId !== "string" || typeof options.seriesNonce !== "string")
            return undefined;
        const record = await seriesDirectory().load(options.seriesId);
        if (!record || record.nonce !== options.seriesNonce || record.roomName !== roomName)
            return undefined;
        return record;
    }
    static rematch(port, settings, opening) {
        resetSeriesState(port.state.series);
        const series = new CasualSeries(port, undefined, randomUUID(), settings, opening.results);
        port.state.series.gameNumber = opening.results.length;
        if (getRematchModeEntry({ mode: opening.mode }).allowsDeckChange) {
            series.beginDeckSelection();
        }
        else {
            series.beginChoosing(opening.chooser);
        }
        return series;
    }
    /** A later game, opened by the previous game's room from a record {@link loadContinuation} accepted. */
    static continueFrom(port, record) {
        const series = new CasualSeries(port, record, record.id, record, [...record.results]);
        series.continued = true;
        series.firstSeat = record.firstSeat;
        series.armArrivalDeadline();
        return series;
    }
    /** Set only in a later game: the room seats a joiner by token instead of by arrival order. */
    get continuation() {
        return this.continued ? this.record : undefined;
    }
    get fixedFirstSeat() {
        return this.continuation ? this.firstSeat : undefined;
    }
    get over() {
        return this.port.state.series.phase === "over";
    }
    /** Whether a seat leaving now is the planned hop to the next game rather than a departure. */
    get hopping() {
        return this.port.state.series.phase === "starting" || this.over;
    }
    seatForToken(token) {
        const seats = this.continuation?.seats;
        if (!seats || typeof token !== "string")
            return undefined;
        const seat = seats.findIndex((entry) => entry.token === token);
        return seat === -1 ? undefined : seat;
    }
    noteFirstSeat(seat) {
        this.firstSeat = seat;
    }
    /** A continuation seat is in its room; once both are, nobody forfeits by absence. */
    noteArrival(seat) {
        this.arrived.add(seat);
        if (this.arrived.size === 2) {
            this.arrivalTimeout?.clear();
            this.arrivalTimeout = undefined;
        }
    }
    /** Re-sends the seat's token to a client that reconnected between games. */
    resendSeat(seat) {
        const token = this.record?.seats[seat].token;
        if (token && !this.over)
            this.port.sendToSeat(seat, { kind: "seat", seriesId: this.id, seatToken: token });
    }
    /**
     * Scores the game that just ended. Synchronous, so the room knows whether the series is over
     * before it decides what to reveal; the store and the next room follow asynchronously.
     */
    recordGame(result, departedSeat) {
        if (this.over)
            return;
        this.results.push(result);
        const series = this.port.state.series;
        series.results.push(result);
        series.wins0 = winsOf(this.results, 0);
        series.wins1 = winsOf(this.results, 1);
        if (departedSeat !== undefined) {
            this.finish({ kind: "won", winnerSeat: OTHER(departedSeat) }, "forfeit");
            return;
        }
        const verdict = seriesVerdict(this.settings.bestOf, this.results);
        if (verdict.kind !== "continue") {
            this.finish(verdict, verdict.kind === "draw" ? "draw" : "won");
            return;
        }
        this.beginChoosing(turnOrderChooser(result, this.firstSeat ?? 0));
    }
    handleMessage(seat, payload, gameStarted) {
        const message = payload;
        if (message?.action === "chooseTurnOrder") {
            if (typeof message.goFirst === "boolean")
                this.chooseTurnOrder(seat, message.goFirst);
            return;
        }
        if (message?.action === "chooseSeriesDeck") {
            this.chooseDeck(seat, message.deck);
            return;
        }
        if (message?.action === "leave")
            this.departed(seat, gameStarted);
    }
    /**
     * A seat is gone for good: it left on purpose, or its reconnection grace ran out. Between games,
     * and before a later game has started, that forfeits the series. During a game the room's own
     * concession already ended the game, and {@link recordGame} forfeits the series from there.
     */
    departed(seat, gameStarted) {
        if (this.over)
            return;
        const betweenGames = this.port.state.series.phase === "choosing" || this.port.state.series.phase === "deckSelection";
        const beforeLaterGame = this.continuation !== undefined && !gameStarted;
        if (betweenGames || beforeLaterGame)
            this.finish({ kind: "won", winnerSeat: OTHER(seat) }, "forfeit");
    }
    dispose() {
        this.clearChoice();
        this.arrivalTimeout?.clear();
    }
    beginDeckSelection() {
        if (!this.ensureRecord()) {
            this.finish({ kind: "draw" }, "aborted");
            return;
        }
        const series = this.port.state.series;
        series.phase = "deckSelection";
        this.startCountdown(SERIES_DECK_SELECTION_SECONDS, () => this.startNextGame(undefined));
    }
    chooseDeck(seat, choice) {
        const series = this.port.state.series;
        if (series.phase !== "deckSelection" || !this.record || isDeckReady(series, seat)) {
            return;
        }
        if (choice !== undefined) {
            const deck = this.port.resolveDeckChoice(choice);
            if (!deck) {
                return;
            }
            const current = this.record.seats[seat];
            const seats = [...this.record.seats];
            seats[seat] = { ...current, ...deck };
            this.record = { ...this.record, seats };
            markDeckChanged(series, seat, !isSameDeck(current.deck, deck.deck));
        }
        markDeckReady(series, seat);
        if (isDeckReady(series, 0) && isDeckReady(series, 1)) {
            this.startNextGame(undefined);
        }
    }
    beginChoosing(chooser) {
        if (!this.ensureRecord()) {
            this.finish({ kind: "draw" }, "aborted");
            return;
        }
        const series = this.port.state.series;
        series.phase = "choosing";
        series.chooserSeat = chooser;
        this.startCountdown(SERIES_TURN_ORDER_SECONDS, () => this.chooseTurnOrder(chooser, true));
    }
    startCountdown(seconds, expire) {
        const series = this.port.state.series;
        series.choiceSecondsLeft = seconds;
        this.choiceTicker = this.port.setInterval(() => {
            if (series.choiceSecondsLeft > 0)
                series.choiceSecondsLeft -= 1;
        }, 1000);
        this.choiceTimeout = this.port.setTimeout(expire, seconds * 1000);
        for (const seat of [0, 1])
            this.resendSeat(seat);
    }
    chooseTurnOrder(seat, goFirst) {
        const series = this.port.state.series;
        if (series.phase !== "choosing" || series.chooserSeat !== seat) {
            return;
        }
        this.startNextGame(goFirst ? seat : OTHER(seat));
    }
    startNextGame(firstSeat) {
        if (!this.record) {
            return;
        }
        this.clearChoice();
        const series = this.port.state.series;
        series.phase = "starting";
        series.chooserSeat = -1;
        series.choiceSecondsLeft = 0;
        series.nextFirstSeat = firstSeat ?? -1;
        this.record = { ...this.record, results: [...this.results], firstSeat, nonce: randomUUID() };
        void this.openNextRoom(this.record);
    }
    async openNextRoom(record) {
        try {
            await seriesDirectory().save(record);
            const roomId = await this.port.createNextRoom({ seriesId: record.id, seriesNonce: record.nonce });
            if (!this.over)
                this.port.state.series.nextRoomId = roomId;
        }
        catch (error) {
            this.port.logError("[CasualSeries] could not open the next game", error);
            this.finish({ kind: "draw" }, "aborted");
        }
    }
    armArrivalDeadline() {
        this.arrivalTimeout = this.port.setTimeout(() => {
            this.arrivalTimeout = undefined;
            const absent = [0, 1].filter((seat) => !this.arrived.has(seat));
            if (absent.length === 1)
                this.finish({ kind: "won", winnerSeat: OTHER(absent[0]) }, "forfeit");
            else if (absent.length === 2)
                this.finish({ kind: "draw" }, "aborted");
        }, SERIES_NEXT_GAME_JOIN_SECONDS * 1000);
    }
    /** Game 1's seats, captured when it ends: the tokens are minted once and kept for the series. */
    ensureRecord() {
        if (this.record)
            return this.record;
        const seats = [0, 1].map((seat) => this.port.seatSnapshot(seat));
        if (!seats[0] || !seats[1])
            return undefined;
        const token = () => randomBytes(24).toString("base64url");
        this.record = {
            id: this.id,
            nonce: "",
            roomName: this.port.roomName,
            bestOf: this.settings.bestOf,
            allowRollback: this.settings.allowRollback === true,
            matchTimer: this.settings.matchTimer,
            timerStartSeconds: this.settings.timerStartSeconds,
            unlimited: this.settings.unlimited === true,
            format: this.settings.format,
            ...(this.settings.roomCode ? { roomCode: this.settings.roomCode } : {}),
            ...(this.settings.spectatorCode ? { spectatorCode: this.settings.spectatorCode } : {}),
            results: [...this.results],
            seats: [
                { ...seats[0], token: token() },
                { ...seats[1], token: token() },
            ],
        };
        return this.record;
    }
    finish(verdict, reason) {
        this.clearChoice();
        this.arrivalTimeout?.clear();
        this.arrivalTimeout = undefined;
        const series = this.port.state.series;
        series.phase = "over";
        series.chooserSeat = -1;
        series.choiceSecondsLeft = 0;
        series.winnerSeat = verdict.kind === "won" ? verdict.winnerSeat : -1;
        series.endReason = reason;
        if (this.record)
            void seriesDirectory()
                .remove(this.id)
                .catch((error) => this.port.logError("[CasualSeries] could not forget a finished series", error));
    }
    clearChoice() {
        this.choiceTimeout?.clear();
        this.choiceTicker?.clear();
        this.choiceTimeout = undefined;
        this.choiceTicker = undefined;
    }
}
function resetSeriesState(series) {
    series.results.clear();
    series.wins0 = 0;
    series.wins1 = 0;
    series.chooserSeat = -1;
    series.choiceSecondsLeft = 0;
    series.nextFirstSeat = -1;
    series.nextRoomId = "";
    series.winnerSeat = -1;
    series.endReason = "";
    series.deckReady0 = false;
    series.deckReady1 = false;
    series.deckChanged0 = false;
    series.deckChanged1 = false;
}
function isDeckReady(series, seat) {
    return seat === 0 ? series.deckReady0 : series.deckReady1;
}
function markDeckReady(series, seat) {
    if (seat === 0) {
        series.deckReady0 = true;
    }
    else {
        series.deckReady1 = true;
    }
}
function markDeckChanged(series, seat, changed) {
    if (seat === 0) {
        series.deckChanged0 = changed;
    }
    else {
        series.deckChanged1 = changed;
    }
}
function isSameDeck(current, next) {
    const sorted = (cards) => [...cards].sort().join(",");
    return sorted(current.mainDeck) === sorted(next.mainDeck) && sorted(current.eggDeck) === sorted(next.eggDeck);
}
