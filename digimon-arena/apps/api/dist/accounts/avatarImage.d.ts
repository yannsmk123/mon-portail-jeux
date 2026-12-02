/** Bytes of a profile picture after validation, with every metadata segment removed. */
export type AvatarImage = {
    bytes: Buffer;
    contentType: AvatarImageType;
    width: number;
    height: number;
};
export type AvatarImageType = "image/jpeg" | "image/png";
export type AvatarImageRejection = "dimensions" | "invalid" | "too_large" | "unsupported";
export declare class AvatarImageError extends Error {
    readonly reason: AvatarImageRejection;
    constructor(reason: AvatarImageRejection);
}
/** Guards the decoder and the browser; a portrait larger than this is scaled down client-side. */
export declare const MAX_AVATAR_DIMENSION = 1024;
/**
 * The only entry point for uploaded bytes. Anything unrecognised is refused by magic number, never
 * by the `Content-Type` the client claimed, and SVG is unsupported by construction because it can
 * carry script.
 */
export declare function inspectAvatarImage(input: Buffer): AvatarImage;
//# sourceMappingURL=avatarImage.d.ts.map