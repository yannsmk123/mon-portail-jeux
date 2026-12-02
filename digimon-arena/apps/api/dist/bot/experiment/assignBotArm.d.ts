import type { BotArm } from "#api/bot/experiment/BotArm";
import type { BotExperiment } from "#api/bot/experiment/BotExperiment";
interface AssignBotArmParams {
    experiment: BotExperiment;
    matchId: string;
}
export declare function assignBotArm({ experiment, matchId }: AssignBotArmParams): BotArm;
export {};
//# sourceMappingURL=assignBotArm.d.ts.map