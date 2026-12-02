export declare const RematchMode: {
    readonly FINISH_SERIES: {
        readonly name: "FINISH_SERIES";
        readonly value: "finish";
        readonly countsFinishedGame: true;
        readonly allowsDeckChange: false;
        readonly drawsFirstSeat: false;
        readonly offeredAfterSeries: false;
    };
    readonly NEW_SERIES: {
        readonly name: "NEW_SERIES";
        readonly value: "new";
        readonly countsFinishedGame: false;
        readonly allowsDeckChange: true;
        readonly drawsFirstSeat: true;
        readonly offeredAfterSeries: true;
    };
};
export type RematchMode = (typeof RematchMode)[keyof typeof RematchMode]["value"];
//# sourceMappingURL=RematchMode.d.ts.map