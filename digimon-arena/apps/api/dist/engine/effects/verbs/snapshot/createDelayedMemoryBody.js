export function createDelayedMemoryBody({ memory, seat, amount }) {
    return async () => {
        memory.addMemoryForSeat(seat, amount, "gainMemory", { isTamerEffect: false });
    };
}
