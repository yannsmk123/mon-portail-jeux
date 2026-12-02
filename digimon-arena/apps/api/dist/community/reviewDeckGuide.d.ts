import { type CommunityGuideError } from "@aegis/shared/decks/community";
type Params = {
    raw: unknown;
};
type Review = {
    allowed: true;
    guide: string | null;
} | {
    allowed: false;
    error: CommunityGuideError;
};
export declare function reviewDeckGuide({ raw }: Params): Review;
export {};
//# sourceMappingURL=reviewDeckGuide.d.ts.map