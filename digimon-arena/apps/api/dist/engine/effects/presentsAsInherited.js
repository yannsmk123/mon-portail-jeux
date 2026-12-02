export function presentsAsInherited(collected) {
    return collected.effect.isInherited && collected.isGainedMainEffect !== true;
}
