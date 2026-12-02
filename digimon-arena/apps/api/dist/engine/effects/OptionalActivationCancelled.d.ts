type Params = {
    activation: {
        available: boolean;
    };
};
export declare class OptionalActivationCancelled extends Error {
    readonly activation: Params["activation"];
    constructor({ activation }: Params);
}
export {};
//# sourceMappingURL=OptionalActivationCancelled.d.ts.map