import { CardKind, EffectDuration, type CardColor, type Seat, type Keyword } from "@aegis/shared";
import type { PrimitivesContext } from "./context.js";
/**
 * The static-continuous grants: keywords, names, colors, kinds and custom
 * effects handed to a permanent or player for a duration.
 */
export declare function createGrantsVerbs(pc: PrimitivesContext): {
    grantDynamicNames: (permanentId: string, names: () => string[], duration: EffectDuration) => void;
    setOriginalCardInfo: (permanentId: string, info: {
        name?: string;
        colors?: CardColor[];
    }, duration: EffectDuration) => void;
    grantKeyword: (permanentId: string, keyword: string, duration: EffectDuration, amount?: number, opts?: {
        continuous?: boolean;
        active?: () => boolean;
        specifiers?: string[];
        sourceCardId?: string;
        sourceInstanceId?: string;
        sourceEffectText?: string;
        sourceSeat?: Seat;
        sourceKinds?: string[];
    }) => void;
    grantDnaLevel: (permanentId: string, level: number, opts?: {
        intoNames?: string[];
        continuous?: boolean;
    }) => void;
    canDnaDigivolve: (materialPermanentIds: string[], resultInstanceId: string, extraMaterialInstanceIds?: string[]) => boolean;
    orderDnaMaterials: (materialPermanentIds: string[], resultInstanceId: string) => string[] | undefined;
    grantedKeywords: (permanentId: string) => {
        keyword: string;
        amount?: number;
    }[];
    grantPlayerKeyword: (seat: Seat, keyword: string, duration: EffectDuration, amount?: number, opts?: {
        ownerSeat?: Seat;
        matches?: (permanentId: string) => boolean;
        sourceCardId?: string;
        effectText?: string;
    }) => void;
    revokeKeyword: (permanentId: string, keyword: string) => void;
    grantLinkMax: (permanentId: string, delta: number, duration: EffectDuration, opts?: {
        continuous?: boolean;
    }) => void;
    grantLinkCostReduction: (permanentId: string, amount: number, traits: string[], duration: EffectDuration, opts?: {
        sourceCardId?: string;
        sourceInstanceId?: string;
        controllerSeat?: Seat;
        optional?: boolean;
        oncePerTurnKey?: string;
    }) => void;
    cannotIgnoreDigivolution: (seat: Seat, duration: EffectDuration) => void;
    isDigivolutionRequirementIgnoreBlocked: (seat: Seat) => boolean;
    addColorGrant: (permanentId: string, color: CardColor, duration: EffectDuration) => void;
    grantKind: (permanentId: string, kinds: import("@aegis/shared").CardKind[], duration: EffectDuration) => void;
    waiveColorRequirement: (instanceId: string, duration: EffectDuration, opts?: {
        alsoColor?: CardColor;
    }) => void;
    conferStackEffects: (targetPermanentId: string, stackInstanceId: string, _duration: EffectDuration, opts?: {
        trigger?: string;
        excludeInherited?: boolean;
        excludeKeywords?: Keyword[];
        inheritedOnly?: boolean;
        granterInstanceId?: string;
    }) => void;
    stackEffectConferrals: () => readonly {
        targetPermanentId: string;
        stackInstanceId: string;
        trigger?: string;
        excludeInherited?: boolean;
        excludeKeywords?: Keyword[];
        inheritedOnly?: boolean;
        granterInstanceId?: string;
    }[];
    projectOnDeletionAtEndOfAttack: (permanentId: string, duration: EffectDuration) => void;
    grantCustomEffect: (instanceId: string, ownerSeat: Seat, token: string, duration: EffectDuration, opts?: {
        activationIdentity?: object;
        isActive?: () => boolean;
        continuous?: boolean;
        sourceCardId?: string;
        recipientPermanentId?: string;
    }) => void;
    grantPlayerCustomEffect: (seat: Seat, ownerSeat: Seat, token: string, duration: EffectDuration, matches: (permanentId: string) => boolean) => void;
    grantCustom: (permanentId: string, grant: Record<string, unknown>, duration: EffectDuration) => void;
};
//# sourceMappingURL=grants.d.ts.map