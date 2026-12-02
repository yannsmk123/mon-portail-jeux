import { getCardDefinition } from "@aegis/shared/cards/registry";
import { CardKind } from "@aegis/shared/schema/enums";
export function getManualBreedingOptions({ player }) {
    const egg = player.eggDeck[0];
    const breeding = player.breeding;
    const definition = breeding ? getCardDefinition(breeding.topCard.cardId) : undefined;
    return {
        canHatch: !breeding && Boolean(egg && getCardDefinition(egg.cardId)?.kinds.includes(CardKind.DigiEgg)),
        canMoveFromBreeding: Boolean(breeding?.topCard.faceUp &&
            definition &&
            (definition.kinds.includes(CardKind.Digimon) || (definition.dp ?? 0) > 0)),
    };
}
