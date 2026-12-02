import type { Seat } from "@aegis/shared/schema/enums";
import type { BotDifficulty } from "@aegis/shared/bot/BotDifficulty";
import type { BotStyle } from "@aegis/shared/bot/BotStyle";
import type { DecisionAnswerObservation } from "#api/bot/decisions/DecisionAnswerObservation";
import { type DefaultBotDeck } from "#api/bot/defaultBotProgram";
import { type BotPolicy } from "#api/bot/policy";
import type { GameEngine } from "#api/engine/GameEngine";
type Params = {
    difficulty: BotDifficulty;
    style: BotStyle;
    engine: GameEngine;
    seat: Seat;
    deck: DefaultBotDeck;
    seed: number;
    onDecisionAnswer: (observation: DecisionAnswerObservation) => void;
};
export declare function createAuditedLevelPolicy({ difficulty, style, engine, seat, deck, seed, onDecisionAnswer, }: Params): BotPolicy;
export {};
//# sourceMappingURL=createAuditedLevelPolicy.d.ts.map