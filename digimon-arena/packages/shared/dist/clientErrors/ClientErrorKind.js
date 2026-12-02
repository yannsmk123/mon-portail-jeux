export const ClientErrorKind = {
    ERROR: { name: "ERROR", value: "error" },
    UNHANDLED_REJECTION: { name: "UNHANDLED_REJECTION", value: "unhandledRejection" },
    RENDER: { name: "RENDER", value: "render" },
    ARENA_3D_FALLBACK: { name: "ARENA_3D_FALLBACK", value: "arena3dFallback" },
};
export const CLIENT_ERROR_KINDS = Object.values(ClientErrorKind).map((entry) => entry.value);
//# sourceMappingURL=ClientErrorKind.js.map