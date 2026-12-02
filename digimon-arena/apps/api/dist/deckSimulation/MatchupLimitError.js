export class MatchupLimitError extends Error {
    constructor(code) {
        super(code);
        this.code = code;
    }
}
