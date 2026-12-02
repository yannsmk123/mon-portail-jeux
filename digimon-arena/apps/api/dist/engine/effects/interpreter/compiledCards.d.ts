import type { EffectModule } from "../EffectModule.js";
import type { CompiledCard } from "@aegis/shared";
declare class CompiledCardRegistry extends Map<string, CompiledCard> {
    #private;
    get revision(): number;
    set(key: string, value: CompiledCard): this;
    delete(key: string): boolean;
    clear(): void;
}
export declare const registeredCompiledCards: CompiledCardRegistry;
export declare const registeredIrModules: Map<string, EffectModule>;
export declare function runtimeCompiledCard(cardId: string): CompiledCard | undefined;
/** Whether the runtime card module owns an inline compiled IR record. */
export declare function hasRegisteredCompiledCard(cardId: string): boolean;
/** Names a card is unconditionally also treated as in every zone. */
export declare function universalNameAliasesFor(cardId: string): string[];
/** Names a card is also treated as only while it is being checked as a DigiXros material. */
export declare function digiXrosOnlyNameAliasesFor(cardId: string): string[];
export {};
//# sourceMappingURL=compiledCards.d.ts.map