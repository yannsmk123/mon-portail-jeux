export class LiveSearchFailure extends Error {
    constructor({ fallback, message }) {
        super(message);
        this.name = "LiveSearchFailure";
        this.fallback = fallback;
    }
}
