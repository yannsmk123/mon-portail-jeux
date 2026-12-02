import type { UsedDeck } from "@aegis/shared/decks/UsedDeck";
import type { LiveMatchPlayerPreview } from "@aegis/shared/protocol/LiveMatchPlayerPreview";
import type { PlayerState } from "@aegis/shared/schema/PlayerState";
type Params = {
    player: PlayerState;
    avatarUrl?: string;
    deck?: Pick<UsedDeck, "mainDeck" | "eggDeck" | "mainDeckArts" | "eggDeckArts">;
    preferredCardId?: string;
};
export declare function getLiveMatchPlayerPreview({ player, avatarUrl, deck, preferredCardId, }: Params): LiveMatchPlayerPreview;
export {};
//# sourceMappingURL=getLiveMatchPlayerPreview.d.ts.map