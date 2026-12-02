import type { Permanent, Seat } from "@aegis/shared";
import type { ReplacementSubscriptionPrevent } from "#api/engine/effects/subtriggers";
import type { DecoySource } from "#api/engine/effects/listDecoySources";
type DecoyReactionDeps = {
    permanentById(id: string): Permanent | undefined;
    isBattleAreaDigimon(permanent: Permanent): boolean;
    hasDecoy(id: string): boolean;
    isDecoyCost(id: string): boolean;
    protectingSource(holder: Permanent, target: Permanent): DecoySource | undefined;
    select(seat: Seat, candidateInstanceIds: string[], min: number, promptText: string, source: DecoySource, affectedPermanentIds: readonly string[]): Promise<string[]>;
    deleteAsCost(holderId: string): Promise<boolean>;
};
export declare const DECOY_EFFECT_TEXT = "\uFF1CDecoy\uFF1E: you may delete this Digimon to prevent 1 of your other Digimon's deletion.";
export declare const DECOY_CONFIRMATION_TEXT = "\uFF1CDecoy\uFF1E: delete this Digimon to prevent the other Digimon's deletion?";
export declare const DECOY_TARGET_CHOICE_TEXT = "\uFF1CDecoy\uFF1E: choose 1 Digimon to protect from deletion";
export declare function decoyLeaveReplacements(holderIds: readonly string[], deps: DecoyReactionDeps): ReplacementSubscriptionPrevent[];
export {};
//# sourceMappingURL=decoyLeaveReplacements.d.ts.map