import type { CompiledCard } from "@aegis/shared";
export declare function auditEffectlessDigimon({ cardId, expected, compiled, validBase, validEgg, invalidBase, }: {
    cardId: string;
    expected: Record<string, unknown> & {
        nameEn?: string;
        playCost?: number;
        evoCosts?: Array<{
            memoryCost: number;
        } & Record<string, unknown>>;
    };
    compiled: CompiledCard;
    validBase: string;
    validEgg?: string;
    invalidBase: string;
}): void;
//# sourceMappingURL=effectlessAudit.testkit.d.ts.map