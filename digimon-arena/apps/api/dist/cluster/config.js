/** Strip scheme and trailing slash: `https://aegis-digi.online/` -> `aegis-digi.online`. */
function hostOf(url) {
    return url.replace(/^[a-z]+:\/\//i, "").replace(/\/+$/, "");
}
export function readClusterConfig(env) {
    const redisUrl = env.AEGIS_REDIS_URL?.trim() || undefined;
    const slot = env.AEGIS_DEPLOYMENT_SLOT ?? "legacy";
    const processPath = env.AEGIS_PROCESS_PATH?.trim() || undefined;
    const publicHost = env.AEGIS_PUBLIC_HOST?.trim() || env.AEGIS_API_URL?.trim() || undefined;
    if (redisUrl !== undefined && processPath === undefined) {
        // A cluster whose processes all advertise the same address hands every client to whichever
        // process the load balancer happens to pick, and the seat reservation it was given lives on
        // another one. That fails as a puzzling "room not found", so refuse it at boot instead.
        throw new Error("AEGIS_PROCESS_PATH must be set when AEGIS_REDIS_URL is set (each process needs a unique public path)");
    }
    if (processPath !== undefined && publicHost === undefined) {
        throw new Error("AEGIS_PUBLIC_HOST (or AEGIS_API_URL) must be set when AEGIS_PROCESS_PATH is set");
    }
    return {
        redisUrl,
        keyPrefix: `aegis:${slot}:`,
        publicAddress: processPath === undefined || publicHost === undefined ? undefined : `${hostOf(publicHost)}/${processPath}`,
    };
}
