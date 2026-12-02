export declare const BotLine: {
    readonly GREETING: {
        readonly name: "GREETING";
        readonly value: "greeting";
        readonly isRepeatable: false;
        readonly text: "Let's battle! Show me your best.";
    };
    readonly BOSS_GREETING: {
        readonly name: "BOSS_GREETING";
        readonly value: "bossGreeting";
        readonly isRepeatable: false;
        readonly text: "You made it this far. Now face my full strength!";
    };
    readonly BIG_DIGIVOLVE: {
        readonly name: "BIG_DIGIVOLVE";
        readonly value: "bigDigivolve";
        readonly isRepeatable: true;
        readonly text: "Digivolve! Go, {card}!";
    };
    readonly PRESSURE: {
        readonly name: "PRESSURE";
        readonly value: "pressure";
        readonly isRepeatable: false;
        readonly text: "Your security is gone. One more hit!";
    };
    readonly LAST_STAND: {
        readonly name: "LAST_STAND";
        readonly value: "lastStand";
        readonly isRepeatable: false;
        readonly text: "No security left... I'm not done yet!";
    };
    readonly VICTORY: {
        readonly name: "VICTORY";
        readonly value: "victory";
        readonly isRepeatable: false;
        readonly text: "Good game! Train hard and try again.";
    };
    readonly DEFEAT: {
        readonly name: "DEFEAT";
        readonly value: "defeat";
        readonly isRepeatable: false;
        readonly text: "You were stronger this time. Good game!";
    };
};
export type BotLine = (typeof BotLine)[keyof typeof BotLine]["value"];
export type BotLineEntry = (typeof BotLine)[keyof typeof BotLine];
//# sourceMappingURL=BotLine.d.ts.map