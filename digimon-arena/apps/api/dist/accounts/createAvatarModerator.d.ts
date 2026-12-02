import type { AvatarImage } from "#api/accounts/avatarImage";
import type { AvatarClassifier, AvatarModeration } from "#api/accounts/avatarClassifier";
export type AvatarModerator = (image: AvatarImage) => Promise<AvatarModeration>;
export declare function createAvatarModerator({ classifiers, allowUnscreened, report, }: {
    classifiers: AvatarClassifier[];
    allowUnscreened: boolean;
    report?: (name: string, error: Error) => void;
}): AvatarModerator;
//# sourceMappingURL=createAvatarModerator.d.ts.map