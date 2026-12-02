import type { CardInstance, GameState, Seat } from "@aegis/shared";
/** CR 13-1-6: a checked card has no area until an effect relocates it or the check ends. */
export interface CheckedCard {
    card: CardInstance;
    seat: Seat;
}
/** Keep exact-card access for Security and "that checked card" effects, without counting it in security. */
export declare function withCheckedCard<T>(state: GameState, entry: CheckedCard, resolve: () => Promise<T>): Promise<T>;
export declare function peekCheckedCard(state: GameState, instanceId: string): CheckedCard | undefined;
/** Claim the card when an effect moves it into an area; it must no longer battle or move to trash afterward. */
export declare function takeCheckedCard(state: GameState, instanceId: string): CardInstance | undefined;
//# sourceMappingURL=checkedCard.d.ts.map