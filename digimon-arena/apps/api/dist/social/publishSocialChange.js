import { socialRuntime } from "#api/social/socialRuntime";
export async function publishSocialChange(accountIds) {
    await socialRuntime.service?.publishChanges(accountIds).catch(() => undefined);
}
