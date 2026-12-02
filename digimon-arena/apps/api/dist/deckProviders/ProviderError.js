export class ProviderError extends Error {
    constructor(status, retryAfter) {
        super("digilab_unavailable");
        this.status = status;
        this.retryAfter = retryAfter;
    }
}
