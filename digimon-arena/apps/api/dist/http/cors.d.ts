/** Resolve the response CORS origin without widening the production allowlist. */
export declare function corsOriginForRequest({ requestOrigin, configuredOrigin, production, }: {
    requestOrigin: string | undefined;
    configuredOrigin: string;
    production: boolean;
}): string | undefined;
//# sourceMappingURL=cors.d.ts.map