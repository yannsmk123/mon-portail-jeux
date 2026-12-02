export declare const ChatReportStatus: {
    readonly AVAILABLE: {
        readonly name: "AVAILABLE";
        readonly value: "available";
    };
    readonly REPORTED: {
        readonly name: "REPORTED";
        readonly value: "reported";
    };
    readonly FAILED: {
        readonly name: "FAILED";
        readonly value: "failed";
    };
};
export type ChatReportStatus = (typeof ChatReportStatus)[keyof typeof ChatReportStatus]["value"];
//# sourceMappingURL=ChatReportStatus.d.ts.map