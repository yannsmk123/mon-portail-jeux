import type { EnforcedRestriction } from "../EffectContext.js";
import { CardColor, CardKind } from "@aegis/shared";
import type { Filter } from "@aegis/shared";
export declare const KIND_MAP: Record<NonNullable<Filter["kind"]>[number], CardKind>;
export declare const COLOR_MAP: Record<NonNullable<Filter["colors"]>[number], CardColor>;
/**
 * `GrantStatic grant: { kind: "Protection", protections: [...] }` token vocabulary (BT16-055,
 * P-162, ST17-07). Each protection decomposes to a single ALREADY enforced restriction kind;
 * `byOpponentEffectsOnly` mirrors the printed wording exactly (some protections are scoped to
 * "your opponent's effects", others — "isn't affected by <De-Digivolve> effects" — are not).
 */
export declare const PROTECTION_TOKEN_MAP: Record<string, {
    restriction: EnforcedRestriction;
    byOpponentEffectsOnly?: boolean;
}>;
/**
 * `GrantStatic grant: "protection"` string-form token vocabulary (BT24-055, EX7-041, ST13-14).
 * Distinct key spellings from {@link PROTECTION_TOKEN_MAP} (the compiler's other encoding of the
 * same concept), but every printed instance is opponent-scoped, unlike some
 * `PROTECTION_TOKEN_MAP` entries.
 */
export declare const PROTECTION_STRING_TOKEN_MAP: Record<string, EnforcedRestriction>;
//# sourceMappingURL=maps.d.ts.map