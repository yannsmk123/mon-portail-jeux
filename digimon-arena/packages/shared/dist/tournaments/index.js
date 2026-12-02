// Tournament program contracts shared by server and client.
// Frozen before wave-1 fan-out; extend additively — parallel worktrees depend
// on these shapes not changing underneath them.
// Official table (Tournament Rules Manual §3.6). Computed once at check-in
// close and frozen; late entry or drops never resize.
export function swissRoundCount(participants) {
    if (participants <= 8)
        return 3;
    if (participants <= 16)
        return 4;
    if (participants <= 32)
        return 5;
    if (participants <= 64)
        return 6;
    if (participants <= 128)
        return 7;
    if (participants <= 256)
        return 8;
    if (participants <= 512)
        return 9;
    return 10;
}
export function topCutSize(participants) {
    if (participants <= 8)
        return 0;
    if (participants <= 16)
        return 2;
    if (participants <= 32)
        return 4;
    if (participants <= 128)
        return 8;
    if (participants <= 512)
        return 16;
    return 32;
}
//# sourceMappingURL=index.js.map