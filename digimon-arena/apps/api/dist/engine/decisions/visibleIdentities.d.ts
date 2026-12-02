import { type GameState, type Seat } from "@aegis/shared";
/**
 * Which cards a decision has to name for itself, so the client can draw them.
 *
 * The synchronized state is redacted per seat (`engine/state/visibility.ts`): a deck is
 * encoded for nobody, a hand only for its owner, and a security card's identity is withheld
 * from BOTH players until it is turned face up (Comprehensive Rules §3-4-3). A decision that
 * offers a card the deciding seat's view does not carry therefore has to publish the identity
 * in `DecisionRequest.options.visibleCards` — otherwise the client resolves nothing for it and
 * draws a card back where a card should be, which is what a reveal-and-choose prompt used to
 * look like for every card it revealed.
 *
 * The rule below is the narrowest one that closes that gap without disclosing anything:
 *
 *   - a card in a seat's OWN hand is named to that seat. The hand is already encoded for its
 *     owner, but a "trash 1 card in your hand" cost that fires mid-chain can arrive before the
 *     client's hand patch, and the unnamed card then drew as a card back;
 *   - a card in a seat's OWN deck or egg deck is named to that seat. You cannot choose out of
 *     a pile you may not look at — the game models a blind pick as a POSITION ("the top card",
 *     "1 of your opponent's security cards"), never as a choice between named instances — so a
 *     decision that offers deck cards to their owner is one that has already shown them;
 *   - a FACE-UP card is named to whoever is deciding. `reveal` turns the cards it shows face
 *     up, so every "reveal the top N and choose among them" is covered wherever the reveal
 *     happened;
 *   - a card the deciding seat can already read on the public board — its own or any face-up
 *     card sitting on a permanent (top card, digivolution stack, linked cards), in the trash
 *     or in the Delay zone — is named too. Those zones are public, so the client CAN normally
 *     resolve them out of its own index; naming them anyway means a prompt no longer depends
 *     on the client's copy of a zone being in step with the server's. It discloses nothing
 *     new: this is the same `faceUp || own` test `exposeCardInZone` applies to the board;
 *   - everything else stays unnamed. A face-down security card is the case that matters: the
 *     engine deliberately offers those as real instances for the player to pick blindly among,
 *     and naming them would hand over the whole stack. A face-down digivolution card under an
 *     OPPONENT's Digimon stays unnamed for the same reason.
 *
 * A `visibleCards` entry a card module supplied itself always wins; this only fills gaps.
 */
export declare function decisionCardIdentities(state: GameState, seat: Seat, instanceIds: readonly string[]): {
    instanceId: string;
    cardId: string;
    artId?: string;
}[];
/** The zone an instance sits in, for the guard test's failure message. */
export declare function zoneOfInstance(state: GameState, instanceId: string): string | undefined;
//# sourceMappingURL=visibleIdentities.d.ts.map