export function createAvatarModerator({ classifiers, allowUnscreened, report = (name, error) => console.warn(`[avatar] ${name} moderation failed:`, error.message), }) {
    return async (image) => {
        if (!classifiers.length)
            return allowUnscreened ? "unscreened" : "unavailable";
        for (const classifier of classifiers) {
            try {
                return await classifier.classify(image);
            }
            catch (error) {
                report(classifier.name, error instanceof Error ? error : new Error(String(error)));
            }
        }
        return "unavailable";
    };
}
