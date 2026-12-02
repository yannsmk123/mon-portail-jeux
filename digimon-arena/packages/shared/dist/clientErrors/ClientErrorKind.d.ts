export declare const ClientErrorKind: {
    readonly ERROR: {
        readonly name: "ERROR";
        readonly value: "error";
    };
    readonly UNHANDLED_REJECTION: {
        readonly name: "UNHANDLED_REJECTION";
        readonly value: "unhandledRejection";
    };
    readonly RENDER: {
        readonly name: "RENDER";
        readonly value: "render";
    };
    readonly ARENA_3D_FALLBACK: {
        readonly name: "ARENA_3D_FALLBACK";
        readonly value: "arena3dFallback";
    };
};
export type ClientErrorKind = (typeof ClientErrorKind)[keyof typeof ClientErrorKind]["value"];
export declare const CLIENT_ERROR_KINDS: readonly ClientErrorKind[];
//# sourceMappingURL=ClientErrorKind.d.ts.map