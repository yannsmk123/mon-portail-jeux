/** Whether a requirement token names a printed keyword rather than a card name or trait. */
export declare function isPrintedKeywordToken(token: string): boolean;
/**
 * Whether `text` (already lowercased) prints the keyword `token` as a keyword — that is,
 * immediately after an opening bracket and followed by the closing bracket, a parameter or a
 * space. "＜Save＞" matches the token `Save`; "＜Material Save＞" and "[Savemon]" do not, which
 * is what separates a real ＜Save＞ card from a substring collision (EX10 seam 12). A keyword
 * printed only inside a parenthetical reminder note still reads as the keyword here; CR
 * §4-22-5 excludes reminder text, which no catalog card currently depends on.
 */
export declare function textPrintsKeyword(text: string, token: string): boolean;
/**
 * Match one "in its text" token against a card's text. Keyword tokens are delimiter-anchored;
 * everything else keeps plain substring semantics (a name or trait fragment).
 */
export declare function textMatchesToken(text: string, token: string): boolean;
//# sourceMappingURL=keywordToken.d.ts.map