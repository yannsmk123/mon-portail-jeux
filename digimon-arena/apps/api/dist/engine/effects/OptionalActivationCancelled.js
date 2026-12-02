export class OptionalActivationCancelled extends Error {
    constructor({ activation }) {
        super("Optional activation cancelled before target commitment");
        this.activation = activation;
    }
}
