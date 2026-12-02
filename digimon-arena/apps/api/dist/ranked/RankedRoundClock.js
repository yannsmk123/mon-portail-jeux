export class RankedRoundClock {
    constructor(startedAt) {
        this.deadline = startedAt + 48 * 60_000;
    }
    getDeadline() {
        return this.deadline;
    }
    getOvertimeTurn() {
        return this.overtimeTurn;
    }
    shouldDrawBeforeTurn({ now, turn }) {
        this.shouldDraw({ now, turn: Math.max(0, turn - 1), safe: false });
        return this.shouldDraw({ now, turn, safe: true });
    }
    shouldDraw({ now, turn, safe }) {
        if (now < this.deadline) {
            return false;
        }
        this.overtimeTurn ??= turn;
        return safe && (turn > this.overtimeTurn + 3 || now >= this.deadline + 6 * 60_000);
    }
}
