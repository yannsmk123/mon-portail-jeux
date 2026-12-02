export type HumanVerifier = (input: {
    token: string;
    ip: string;
}) => Promise<boolean>;
export declare function turnstileVerifier({ secret, fetch, }: {
    secret: string;
    fetch?: typeof globalThis.fetch;
}): HumanVerifier;
//# sourceMappingURL=turnstileVerifier.d.ts.map