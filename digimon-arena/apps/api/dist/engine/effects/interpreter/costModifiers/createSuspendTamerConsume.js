export function createSuspendTamerConsume({ ctx }) {
    return () => {
        const tamer = ctx.source.permanent();
        if (tamer !== undefined)
            ctx.fx.payActivationCost?.(tamer.permanentId, "suspend");
    };
}
