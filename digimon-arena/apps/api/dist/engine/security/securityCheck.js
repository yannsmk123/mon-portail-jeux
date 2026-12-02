import { EffectTiming, Zone, } from "@aegis/shared";
import { peekCheckedCard, takeCheckedCard, withCheckedCard } from "./checkedCard.js";
import { resolveSecurityBattle } from "../combat/resolve.js";
import { extractCardAt, insertCard } from "../state/access.js";
/**
 * Run a security check triggered by a successful player-directed attack.
 *
 * @param defenderSeat the seat whose security is being checked (the attacked player)
 * @param attacker     the attacking permanent
 * @param reason       what opened the check: `"attack"` (a successful player-directed
 *                     attack) or `"piercing"`. Only `"attack"` can win the game on empty
 *                     security — see below.
 * @returns nothing; mutates GameState (security/trash zones) and may end the game
 */
export async function runSecurityCheck(state, emit, win, deps, defenderSeat, attacker, reason = "attack", options = {}) {
    const defender = state.players[defenderSeat];
    if (defender === undefined)
        return;
    if (deps.strikeFor(attacker) <= 0)
        return; // Source: `if (AttackingPermanent.Strike == 0) yield break;`
    // Empty security ends the game only for an attack that was successful against the
    // PLAYER (Comprehensive Rules 11-5-1-2 / 1-2-3-1). A ＜Piercing＞ check follows a battle
    // against a Digimon, so the attack was successful against that Digimon, not the player:
    // it checks security but can never win. The reference client guards the same path with
    // `SecurityCards.Count >= 1`.
    if (defender.security.length === 0) {
        if (reason !== "attack")
            return;
        const attackerPermanent = deps.permanentById(attacker.permanentId);
        if (attackerPermanent) {
            win.declareWinner(attackerPermanent.controllerSeat, "security");
        }
        return;
    }
    const attackerIsDigimon = () => deps.isBattleAreaDigimon?.(attacker.permanentId) ?? deps.permanentById(attacker.permanentId) !== undefined;
    let checkedCount = 0;
    // Security checks resolve one card at a time. Re-read the attacker's live Strike
    // before every next card: a resolved Security effect can add/remove
    // ＜Security Attack ±N＞ or De-Digivolve away an inherited grant. Snapshotting the
    // opening value incorrectly performs checks the attacker is no longer allowed to
    // make (P-033 Q4147 and P-068).
    while (true) {
        // A prior check may have removed sources or otherwise changed a conditional
        // Security Attack aura. Refresh both the strike read and the synchronized ledger/UI
        // before deciding whether the next card is checked (BT1-085 Q947).
        await deps.recomputeContinuousEffects?.();
        if (checkedCount >= deps.strikeFor(attacker))
            break;
        // Stop if the attacker left play or stopped being a Digimon (Source: StopSecurityCheck()).
        if (!attackerIsDigimon() && options.allowMissingAttacker !== true)
            break;
        if (defender.security.length === 0)
            break;
        if (win.isGameOver)
            break;
        const revealed = defender.security[0];
        if (revealed === undefined)
            break;
        // A pre-existing face-up security card triggers whenCheckedFaceUpSecurity at the reveal
        // (KB BT20-055: "when your Digimon checks a face-up security card"). Check the flag now,
        // before the reveal sets it, so a face-down card never triggers the event.
        const wasAlreadyFaceUp = revealed.faceUp === true;
        // Reveal the top security card. Source: it becomes face-up during the check.
        revealed.faceUp = true;
        checkedCount += 1;
        // Announce the reveal before anything the revealed card causes. Everything below —
        // the triggers, the [Security] effect and any decision it opens, the battle — is a
        // consequence of this card, and the client cannot present it as one until it has been
        // told which card was flipped. `securityChecked` closes the check with the outcome.
        // Presentation hints, read before anything resolves: whether the card carries a
        // [Security] effect that will activate now (the client docks it at the side of the
        // screen for the whole resolution) and whether it is a Security Digimon (it holds
        // centre-stage for its battle).
        const hints = deps.hasSecurityEffect === undefined
            ? {}
            : {
                hasSecurityEffect: deps.hasSecurityEffect(revealed, attacker.permanentId, wasAlreadyFaceUp),
                isDigimon: deps.isDigimon(revealed),
            };
        emit({
            kind: "securityRevealed",
            ...(revealed.artId ? { artId: revealed.artId } : {}),
            ...(deps.permanentById(attacker.permanentId)?.topCard.artId
                ? { attackerArtId: deps.permanentById(attacker.permanentId).topCard.artId }
                : {}),
            ...(deps.isDigimon(revealed) ? { securityCardDP: deps.securityCardDp(revealed) } : {}),
            attackerDP: deps.dpOf(attacker.permanentId),
            securityCountBefore: defender.security.length,
            seat: defenderSeat,
            revealedCardId: revealed.cardId,
            attackerPermanentId: attacker.permanentId,
            ...hints,
        });
        // CR 13-1-6: the checked card leaves security before triggered effects resolve.
        // Keep it accessible only by its exact identity while it has no area.
        extractCardAt(defender, Zone.Security, 0);
        let securityBattleScopeId;
        let securityBattleScopeClosed = false;
        await withCheckedCard(state, { card: revealed, seat: defenderSeat }, async () => {
            securityBattleScopeId = deps.isDigimon(revealed) && attackerIsDigimon() ? deps.beginBattleScope?.() : undefined;
            const activateCheckTriggers = deps.prepareCheckTriggers?.({
                attackerPermanentId: attacker.permanentId,
                securityInstanceId: revealed.instanceId,
                defenderSeat,
                wasAlreadyFaceUp,
            });
            // Q4284: Security immediately activates; all other simultaneous triggers remain pending.
            const securityEffectActivated = await deps.resolveSecurityEffect(revealed, attacker.permanentId, wasAlreadyFaceUp);
            if (activateCheckTriggers !== undefined) {
                await activateCheckTriggers();
            }
            else {
                // Subsystem fakes may expose separate ports; GameEngine supplies the unified pool.
                if (wasAlreadyFaceUp) {
                    await deps.fireSubTrigger?.("whenCheckedFaceUpSecurity", {
                        attackerPermanentId: attacker.permanentId,
                        securityInstanceId: revealed.instanceId,
                    });
                }
                const info = {
                    attackerPermanentId: attacker.permanentId,
                    securityInstanceId: revealed.instanceId,
                    removedFromSecuritySeat: defenderSeat,
                };
                await deps.fireTiming(EffectTiming.OnSecurityCheck, info);
                await deps.fireTiming(EffectTiming.OnLoseSecurity, info);
                await deps.fireSubTrigger?.("whenSecurityRemoved", info);
            }
            const stillChecked = peekCheckedCard(state, revealed.instanceId) !== undefined;
            const hadSecurityEffect = securityEffectActivated || !stillChecked;
            const battlesAttacker = stillChecked && deps.isDigimon(revealed) && attackerIsDigimon();
            const resolution = battlesAttacker
                ? "battle"
                : hadSecurityEffect
                    ? "effect"
                    : "trashed";
            let checkedEmitted = false;
            const emitChecked = (battle) => {
                if (checkedEmitted)
                    return;
                checkedEmitted = true;
                emit({
                    kind: "securityChecked",
                    ...(revealed.artId ? { artId: revealed.artId } : {}),
                    ...(deps.permanentById(attacker.permanentId)?.topCard.artId
                        ? { attackerArtId: deps.permanentById(attacker.permanentId).topCard.artId }
                        : {}),
                    seat: defenderSeat,
                    revealedCardId: revealed.cardId,
                    resolution,
                    ...(battle === undefined ? {} : { battle }),
                });
            };
            let trashedFromSecurity = false;
            const finishBattleMovement = () => {
                trashedFromSecurity ||=
                    peekCheckedCard(state, revealed.instanceId) !== undefined && trashIfStillLoose(state, defenderSeat, revealed);
                takeCheckedCard(state, revealed.instanceId);
            };
            const battle = battlesAttacker
                ? await battleSecurityDigimon(deps, attacker, revealed, emitChecked, finishBattleMovement)
                : undefined;
            emitChecked(battle);
            finishBattleMovement();
            if (trashedFromSecurity) {
                await deps.fireSubTrigger?.("whenCardTrashedFromSecurity", {
                    attackerPermanentId: attacker.permanentId,
                    securityInstanceId: revealed.instanceId,
                    removedFromSecuritySeat: defenderSeat,
                    trashedFromSecurityInstanceIds: [revealed.instanceId],
                });
            }
            if (battlesAttacker) {
                await deps.fireSubTrigger?.("whenSecurityBattleEnded", {
                    attackerPermanentId: attacker.permanentId,
                    securityInstanceId: revealed.instanceId,
                });
            }
            if (battle !== undefined && deps.sweepEndOfBattle !== undefined) {
                await deps.sweepEndOfBattle?.(securityBattleScopeId);
                securityBattleScopeClosed = true;
            }
            else if (securityBattleScopeId !== undefined) {
                deps.endBattleScope?.(securityBattleScopeId);
                securityBattleScopeClosed = true;
            }
        }).catch((error) => {
            if (securityBattleScopeId !== undefined && !securityBattleScopeClosed) {
                deps.endBattleScope?.(securityBattleScopeId);
            }
            throw error;
        });
        // A loss may have been flagged by an effect during resolution.
        if (win.resolveLossFlags())
            break;
        await deps.settleAfterCheck?.();
        if (win.resolveLossFlags())
            break;
    }
}
/**
 * Battle the attacker against the revealed Security Digimon (CR 13-1-8-3).
 * Source: the battle branch of ISecurityCheck.
 *
 * Returns the comparison and actual attacker-removal result for `securityChecked`,
 * or `undefined` when no compare happened (the attacker left play in between).
 */
async function battleSecurityDigimon(deps, attacker, revealed, emitChecked, finishBattleMovement) {
    // The removal watchers that ran between the check and this battle may have
    // removed the attacker from play; there is nothing left to battle then.
    const attackerPermanent = deps.permanentById(attacker.permanentId);
    if (attackerPermanent === undefined) {
        emitChecked(undefined);
        return undefined;
    }
    const attackerDP = deps.dpOf(attacker.permanentId);
    const securityCardDP = deps.securityCardDp(revealed);
    const outcome = resolveSecurityBattle({
        attackerPermanentId: attacker.permanentId,
        attackerDP,
        securityCardDP,
    });
    // The Security Digimon is a loose card, not a field permanent: CR 14-2-3 keeps it
    // alive whatever the DP compare says, and CR 13-1-8-4 sends it to the trash unless
    // an effect gave it an area — which is exactly what trashIfStillLoose applies.
    // The compare marks the attacker as a loser, but a would-leave replacement can
    // prevent the requested deletion (for example EX11-012 Medusamon pays a Token).
    // Publish the observable result so the security-clash presentation does not show
    // a deletion animation for a Digimon that remains on the field.
    const buildResult = () => ({
        ...outcome,
        attackerDeleted: deps.permanentById(attacker.permanentId) === undefined,
        attackerDP,
        securityCardDP,
    });
    if (outcome.attackerDeleted) {
        // ＜Jamming＞ (§16-9): attacker with Jamming isn't deleted in Security Digimon battles.
        // A "can't be deleted in battle" grant spares it too — LM-003 Q3991 states the protection
        // covers battles against Security Digimon, which are battles like any other.
        const spared = deps.hasKeyword?.(attackerPermanent.permanentId, "Jamming") === true ||
            deps.hasRestriction?.(attackerPermanent.permanentId, "beDeletedInBattle") === true;
        if (!spared) {
            await deps.deletePermanents([attacker.permanentId], () => {
                emitChecked(buildResult());
                // CR 13-1-8-4: finish the checked card's movement before the deletion's
                // triggered effects activate (for example, Super Hacking linking it from trash).
                finishBattleMovement();
            });
            emitChecked(buildResult());
            return buildResult();
        }
        emitChecked(buildResult());
        return buildResult();
    }
    else if (outcome.securityDigimonDeleted) {
        emitChecked(buildResult());
        // A Security Digimon battle is still a battle for "when this Digimon wins a battle"
        // (BT26-038 Q7020). Publish after the losing-side deletion/prevention boundary, matching
        // Q7022/Q7023, even though the Security Digimon itself is a loose card and never deleted.
        await deps.fireSubTrigger?.("whenBattleWon", {
            attackerPermanentId: attacker.permanentId,
            securityInstanceId: revealed.instanceId,
            subjectPermanentId: attacker.permanentId,
        });
        return buildResult();
    }
    emitChecked(buildResult());
    return buildResult();
}
/** Move `card` to the seat's trash if it is not already in another zone. */
function trashIfStillLoose(state, seat, card) {
    const player = state.players[seat];
    if (player === undefined)
        return false;
    const inHand = player.hand.some((c) => c.instanceId === card.instanceId);
    const inSecurity = player.security.some((c) => c.instanceId === card.instanceId);
    const onField = player.battleArea.some((p) => p.topCard?.instanceId === card.instanceId);
    const inTrash = player.trash.some((c) => c.instanceId === card.instanceId);
    const inDeck = player.deck.some((c) => c.instanceId === card.instanceId);
    const inDelay = player.delayZone?.some((c) => c.instanceId === card.instanceId) ?? false;
    if (inHand || inSecurity || onField || inTrash || inDeck || inDelay)
        return false;
    insertCard(player, Zone.Trash, card);
    return true;
}
