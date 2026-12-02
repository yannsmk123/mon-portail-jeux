import { getPackPullRates } from "#shared/packOpening/getPackPullRates";
import { PackRarity } from "#shared/packOpening/PackRarity";
export function getPackCardRarity({ card, setId }) {
    if (card.rarity === PackRarity.ULTRA_RARE.value && getPackPullRates({ setId }).ultimateRare === 0) {
        return PackRarity.SECRET_RARE.value;
    }
    return card.rarity;
}
//# sourceMappingURL=getPackCardRarity.js.map