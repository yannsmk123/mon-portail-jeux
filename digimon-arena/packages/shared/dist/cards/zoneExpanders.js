import { effectiveStaticTraits, sameTrait } from "./effectiveTraits.js";
/** Whether `seat`'s expander may be used now. The caller still checks suspension and `appliesTo`. */
export function digiXrosZoneExpanderActiveOnTurn(expander, seat, turnSeat) {
    return expander.yourTurnOnly !== true || seat === turnSeat;
}
function cardHasTrait(def, trait) {
    return effectiveStaticTraits(def).some((t) => sameTrait(t, trait));
}
const hasAnyTrait = (def, traits) => traits.some((t) => cardHasTrait(def, t));
export const DIGIXROS_ZONE_EXPANDERS = {
    // BT10-087 (Taiki Kudo): when playing 1 Digimon with DigiXros requirements,
    // suspending this Tamer permits cards from under any of your Tamers (Q2011/Q2012).
    // The DigiXros subsystem checks the played card's requirement before consulting expanders.
    "BT10-087": {
        appliesTo: () => true,
        underTamerMax: 100,
        underTamerHostScope: "any",
        trashMax: 0,
        requiresSinglePlay: true,
        yourTurnOnly: true,
    },
    // BT10-088 (Kiriha Aonuma): the same unrestricted under-your-Tamers permission
    // as Taiki, with no trait gate (Q2016/Q2017).
    "BT10-088": {
        appliesTo: () => true,
        underTamerMax: 100,
        underTamerHostScope: "any",
        trashMax: 0,
        requiresSinglePlay: true,
        yourTurnOnly: true,
    },
    // BT11-095 (Taiki, Kiriha, & Nene): the same unrestricted "1 Digimon card with DigiXros
    // requirements" permission. Cards may come from under ANY of the player's Tamers (Q2125/Q2126),
    // but never from a Digimon's digivolution cards (Q2127).
    "BT11-095": {
        appliesTo: () => true,
        underTamerMax: 100,
        trashMax: 0,
        requiresSinglePlay: true,
        yourTurnOnly: true,
    },
    // BT19-079 (Taiki Kudo): "[All Turns] When any of your [Xros Heart] Digimon with DigiXros would be
    // played, by suspending this Tamer, you may place cards from under your Tamers as DigiXros
    // materials." (documented behavior — gate [Xros Heart]; under-Tamer max 100 (unlimited), no trash.)
    "BT19-079": {
        appliesTo: (def) => hasAnyTrait(def, ["Xros Heart"]),
        underTamerMax: 100,
        trashMax: 0,
    },
    // BT19-081 (Kiriha Aonuma): "[All Turns] When any of your [Blue Flare] trait Digimon cards with
    // DigiXros requirements would be played, by suspending this Tamer, you may place cards from under
    // your Tamers as digivolution cards for a DigiXros." Gate [Blue Flare]; any of the player's Tamers
    // (Q3143); under-Tamer max unlimited, no trash.
    "BT19-081": {
        appliesTo: (def) => hasAnyTrait(def, ["Blue Flare"]),
        underTamerMax: 100,
        trashMax: 0,
    },
    // BT19-087 (Nene Amano): gate [Composite] OR [Twilight]; under-Tamer max 1 + trash max 1
    // (documented behavior).
    "BT19-087": {
        appliesTo: (def) => hasAnyTrait(def, ["Composite", "Twilight"]),
        underTamerMax: 1,
        trashMax: 1,
    },
    // EX4-062 (Nene Amano & Kiriha Aonuma): gate [Blue Flare] OR [Twilight]; under-Tamer max 1 +
    // trash max 1 (documented behavior).
    "EX4-062": {
        appliesTo: (def) => hasAnyTrait(def, ["Blue Flare", "BlueFlare", "Twilight"]),
        underTamerMax: 1,
        trashMax: 1,
        requiresSinglePlay: true,
    },
    // EX10-064 (Yuu Amano & Nene Amano): "1 card under your Tamers and 1 card in your trash
    // can also be placed" for each qualifying DigiXros play. The IR keyword registry exposes
    // the capability, while this expander entry supplies the live Tamer activation cost/path.
    "EX10-064": {
        appliesTo: (def) => hasAnyTrait(def, ["Bagra Army", "Twilight"]),
        underTamerMax: 1,
        trashMax: 1,
    },
};
/** The registered DigiXros zone-expander for a Tamer card id, or undefined when it is not one. */
export function digiXrosZoneExpanderFor(cardId) {
    return DIGIXROS_ZONE_EXPANDERS[cardId];
}
//# sourceMappingURL=zoneExpanders.js.map