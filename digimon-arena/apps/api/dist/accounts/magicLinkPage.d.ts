export type MagicLinkPageState = {
    kind: "confirm";
    token: string;
} | {
    kind: "unavailable";
    homeUrl: string;
};
export declare function magicLinkPage(state: MagicLinkPageState): string;
//# sourceMappingURL=magicLinkPage.d.ts.map