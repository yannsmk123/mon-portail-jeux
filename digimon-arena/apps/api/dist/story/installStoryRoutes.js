import { getStoryMilestones } from "@aegis/shared/story/getStoryMilestones";
import { getStoryGuestHash } from "#api/story/getStoryGuestHash";
export function installStoryRoutes({ app, store, session }) {
    app.get(["/story/progress", "/story/campaign-progress"], async (req, res, next) => {
        res.set("Cache-Control", "no-store");
        try {
            const send = (progress) => {
                if (req.path === "/story/campaign-progress") {
                    const campaignProgress = {
                        ...progress,
                        milestones: getStoryMilestones(progress),
                        contentRevision: "story-catalog-v3",
                    };
                    res.json(campaignProgress);
                    return;
                }
                res.json(progress);
            };
            const auth = await session(req);
            if (!auth) {
                const guestHash = getStoryGuestHash(req.get("Authorization")?.replace(/^StoryGuest /, ""));
                if (!guestHash) {
                    res.status(401).json({ error: "story_guest_token_required" });
                    return;
                }
                send(await store.getGuestProgress(guestHash));
                return;
            }
            send(await store.getProgress(auth.account.id));
        }
        catch (error) {
            next(error);
        }
    });
}
