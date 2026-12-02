import { getOfferedRematchModes } from "@aegis/shared/protocol/getOfferedRematchModes";
import { getRematchMode } from "@aegis/shared/protocol/getRematchMode";
import { getRematchModeEntry } from "@aegis/shared/protocol/getRematchModeEntry";
import { RematchStatus } from "@aegis/shared/protocol/RematchStatus";
import { turnOrderChooser } from "#api/rooms/series/seriesRules";
export class RematchOffer {
    constructor(params) {
        this.params = params;
        this.firstSeat = 0;
    }
    noteFirstSeat(seat) {
        this.firstSeat = seat;
    }
    open({ result, departed }) {
        this.result = result;
        const endReason = this.readSeries().endReason;
        const forfeited = endReason === "forfeit" || endReason === "aborted";
        this.setStatus(departed || forfeited ? RematchStatus.CLOSED.value : RematchStatus.OPEN.value);
    }
    close() {
        const status = this.readSeries().rematchStatus;
        if (status === RematchStatus.OPEN.value || status === RematchStatus.OFFERED.value) {
            this.setStatus(RematchStatus.CLOSED.value);
        }
    }
    handleMessage(seat, payload) {
        const message = payload;
        if (message?.action === "offerRematch") {
            this.offer(seat, getRematchMode({ mode: message.mode }));
            return;
        }
        if (message?.action === "answerRematch" && typeof message.accept === "boolean") {
            this.answer(seat, message.accept);
        }
    }
    offer(seat, mode) {
        if (!getOfferedRematchModes({ afterSeries: this.params.afterSeries }).includes(mode)) {
            return;
        }
        const series = this.readSeries();
        const answersOpponent = series.rematchStatus === RematchStatus.OFFERED.value && series.rematchOfferSeat !== seat;
        if (answersOpponent && series.rematchMode === mode) {
            this.accept();
            return;
        }
        if (series.rematchStatus !== RematchStatus.OPEN.value && !answersOpponent) {
            return;
        }
        series.rematchOfferSeat = seat;
        series.rematchMode = mode;
        this.setStatus(RematchStatus.OFFERED.value);
    }
    answer(seat, accept) {
        const series = this.readSeries();
        if (series.rematchStatus !== RematchStatus.OFFERED.value || series.rematchOfferSeat === seat) {
            return;
        }
        if (accept) {
            this.accept();
            return;
        }
        this.setStatus(RematchStatus.DECLINED.value);
    }
    accept() {
        if (this.result === undefined) {
            return;
        }
        this.setStatus(RematchStatus.ACCEPTED.value);
        const mode = getRematchModeEntry({ mode: this.readSeries().rematchMode });
        const opened = this.params.startSeries({
            chooser: turnOrderChooser(this.result, this.firstSeat),
            results: mode.countsFinishedGame ? [this.result] : [],
            mode: mode.value,
        });
        if (!opened) {
            this.setStatus(RematchStatus.CLOSED.value);
        }
    }
    setStatus(status) {
        this.readSeries().rematchStatus = status;
    }
    readSeries() {
        return this.params.readState().series;
    }
}
