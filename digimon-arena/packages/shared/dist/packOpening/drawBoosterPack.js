import { findPackRarity } from "#shared/packOpening/findPackRarity";
import { getPackCardRarity } from "#shared/packOpening/getPackCardRarity";
import { getPackPullRates } from "#shared/packOpening/getPackPullRates";
import { BoxHit } from "#shared/packOpening/BoxHit";
import { listPackAlternateArts } from "#shared/packOpening/listPackAlternateArts";
import { PackRarity } from "#shared/packOpening/PackRarity";
import { BOOSTER_PACK_COMMON_SLOTS, BOOSTER_PACK_UNCOMMON_SLOTS } from "#shared/packOpening/BoosterPackSlots";
function rollHitRarity({ roll, alternateChance, rates, pools }) {
    const weightedRarities = [
        { rarity: PackRarity.SECRET_RARE.value, chance: rates.secretRare },
        { rarity: PackRarity.ULTRA_RARE.value, chance: rates.ultimateRare },
        { rarity: PackRarity.SUPER_RARE.value, chance: rates.superRare },
    ];
    let threshold = alternateChance;
    for (const { rarity, chance } of weightedRarities) {
        if (!pools.get(rarity)?.length) {
            continue;
        }
        threshold += chance;
        if (roll < threshold) {
            return rarity;
        }
    }
    return PackRarity.RARE.value;
}
function resolveAvailableRarity({ rarity, pools }) {
    let current = rarity;
    while (current && !pools.get(current)?.length) {
        current = findPackRarity(current)?.fallback;
    }
    return current;
}
function groupByRarity({ cards, setId }) {
    const normalizedCards = cards.map((card) => {
        const rarity = getPackCardRarity({ card, setId });
        if (rarity === card.rarity) {
            return card;
        }
        return { ...card, rarity };
    });
    const pools = new Map();
    for (const entry of Object.values(PackRarity)) {
        pools.set(entry.value, normalizedCards.filter((card) => card.rarity === entry.value));
    }
    return pools;
}
function drawPlannedHit({ hit, alternateArts, random }) {
    if (hit === BoxHit.ALTERNATE_ART.value) {
        const alternate = alternateArts[Math.floor(random() * alternateArts.length)];
        return { rarity: PackRarity.RARE.value, alternate };
    }
    return { rarity: hit, alternate: undefined };
}
function drawRolledHit({ alternateArts, rates, pools, random }) {
    const alternateChance = alternateArts.length > 0 ? rates.alternateArt : 0;
    const roll = random();
    const alternate = roll < alternateChance ? alternateArts[Math.floor(random() * alternateArts.length)] : undefined;
    return { rarity: rollHitRarity({ roll, alternateChance, rates, pools }), alternate };
}
export function drawBoosterPack({ cards, setId, random, hit }) {
    const pools = groupByRarity({ cards, setId });
    const rates = getPackPullRates({ setId });
    const alternateArts = listPackAlternateArts({ cards, setId });
    const { rarity: hitRarity, alternate } = hit
        ? drawPlannedHit({ hit, alternateArts, random })
        : drawRolledHit({ alternateArts, rates, pools, random });
    const slots = [
        ...Array.from({ length: BOOSTER_PACK_COMMON_SLOTS }, () => PackRarity.COMMON.value),
        ...Array.from({ length: BOOSTER_PACK_UNCOMMON_SLOTS }, () => PackRarity.UNCOMMON.value),
        PackRarity.RARE.value,
        hitRarity,
    ];
    const drawn = [];
    for (const [index, slot] of slots.entries()) {
        if (index === slots.length - 1 && alternate) {
            drawn.push(alternate);
            continue;
        }
        const rarity = resolveAvailableRarity({ rarity: slot, pools });
        if (!rarity) {
            continue;
        }
        const pool = pools.get(rarity) ?? [];
        const unused = pool.filter((card) => !drawn.includes(card));
        const candidates = unused.length > 0 ? unused : pool;
        const card = candidates[Math.floor(random() * candidates.length)];
        if (card) {
            drawn.push(card);
        }
    }
    return drawn;
}
//# sourceMappingURL=drawBoosterPack.js.map