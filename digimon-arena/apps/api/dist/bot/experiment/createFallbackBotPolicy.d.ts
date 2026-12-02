import type { Intent } from "@aegis/shared/protocol/intents";
import type { BotPolicy } from "#api/bot/policy";
interface CreateFallbackBotPolicyParams {
    name: string;
    candidate: BotPolicy<Intent | Promise<Intent>>;
    standard: BotPolicy<Intent | Promise<Intent>>;
    onFallback: () => void;
}
export declare function createFallbackBotPolicy({ name, candidate, standard, onFallback, }: CreateFallbackBotPolicyParams): BotPolicy<Intent | Promise<Intent>>;
export {};
//# sourceMappingURL=createFallbackBotPolicy.d.ts.map