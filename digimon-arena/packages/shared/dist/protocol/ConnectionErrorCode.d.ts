export declare const ConnectionErrorCode: {
    readonly MESSAGE_TOO_LARGE: {
        readonly name: "MESSAGE_TOO_LARGE";
        readonly value: "AEGIS_MESSAGE_TOO_LARGE";
        readonly codes: readonly [1009, 413];
    };
    readonly CONNECTION_LOST: {
        readonly name: "CONNECTION_LOST";
        readonly value: "AEGIS_CONNECTION_LOST";
        readonly codes: readonly [1006];
    };
    readonly RECONNECT_FAILED: {
        readonly name: "RECONNECT_FAILED";
        readonly value: "AEGIS_RECONNECT_FAILED";
        readonly codes: readonly [];
    };
    readonly SEAT_TRANSFERRED: {
        readonly name: "SEAT_TRANSFERRED";
        readonly value: "AEGIS_SEAT_TRANSFERRED";
        readonly codes: readonly [4004];
    };
    readonly SESSION_EXPIRED: {
        readonly name: "SESSION_EXPIRED";
        readonly value: "AEGIS_SESSION_EXPIRED";
        readonly codes: readonly [4408, 410, 522, 524, 4212, 4214];
    };
    readonly TOO_MANY_MESSAGES: {
        readonly name: "TOO_MANY_MESSAGES";
        readonly value: "AEGIS_TOO_MANY_MESSAGES";
        readonly codes: readonly [4429, 429];
    };
    readonly SERVER_UNAVAILABLE: {
        readonly name: "SERVER_UNAVAILABLE";
        readonly value: "AEGIS_SERVER_UNAVAILABLE";
        readonly codes: readonly [1011, 1013, 502, 503, 504, "AEGIS_GATEWAY_UNAVAILABLE", "AEGIS_DEPLOYMENT_DRAINING"];
    };
    readonly GUEST_DECLINED: {
        readonly name: "GUEST_DECLINED";
        readonly value: "AEGIS_GUEST_DECLINED";
        readonly codes: readonly [4403];
    };
    readonly HOST_LEFT: {
        readonly name: "HOST_LEFT";
        readonly value: "AEGIS_HOST_LEFT";
        readonly codes: readonly [4410];
    };
    readonly TOURNAMENT_CANCELLED: {
        readonly name: "TOURNAMENT_CANCELLED";
        readonly value: "AEGIS_TOURNAMENT_CANCELLED";
        readonly codes: readonly [4411];
    };
    readonly ROOM_FULL: {
        readonly name: "ROOM_FULL";
        readonly value: "AEGIS_ROOM_FULL";
        readonly codes: readonly [];
    };
    readonly NAME_TAKEN: {
        readonly name: "NAME_TAKEN";
        readonly value: "AEGIS_NAME_TAKEN";
        readonly codes: readonly [];
    };
    readonly ROOM_SETTINGS_MISMATCH: {
        readonly name: "ROOM_SETTINGS_MISMATCH";
        readonly value: "AEGIS_ROOM_SETTINGS_MISMATCH";
        readonly codes: readonly [];
    };
    readonly ROOM_CODE_INVALID: {
        readonly name: "ROOM_CODE_INVALID";
        readonly value: "AEGIS_ROOM_CODE_INVALID";
        readonly codes: readonly [];
    };
    readonly ACCOUNT_REQUIRED: {
        readonly name: "ACCOUNT_REQUIRED";
        readonly value: "AEGIS_ACCOUNT_REQUIRED";
        readonly codes: readonly [];
    };
    readonly ALREADY_IN_MATCH: {
        readonly name: "ALREADY_IN_MATCH";
        readonly value: "AEGIS_ALREADY_IN_MATCH";
        readonly codes: readonly [];
    };
    readonly RANKED_SEARCH_ACTIVE: {
        readonly name: "RANKED_SEARCH_ACTIVE";
        readonly value: "AEGIS_RANKED_SEARCH_ACTIVE";
        readonly codes: readonly [];
    };
    readonly JOIN_REFUSED: {
        readonly name: "JOIN_REFUSED";
        readonly value: "AEGIS_JOIN_REFUSED";
        readonly codes: readonly [525];
    };
};
export type ConnectionErrorCode = (typeof ConnectionErrorCode)[keyof typeof ConnectionErrorCode]["value"];
//# sourceMappingURL=ConnectionErrorCode.d.ts.map