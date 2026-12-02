export declare const FriendshipError: {
    readonly NOT_FOUND: {
        readonly name: "NOT_FOUND";
        readonly value: "not_found";
    };
    readonly BLOCKED: {
        readonly name: "BLOCKED";
        readonly value: "blocked";
    };
    readonly LIMIT_REACHED: {
        readonly name: "LIMIT_REACHED";
        readonly value: "limit_reached";
    };
    readonly ALREADY_FRIENDS: {
        readonly name: "ALREADY_FRIENDS";
        readonly value: "already_friends";
    };
    readonly SELF: {
        readonly name: "SELF";
        readonly value: "self";
    };
};
export type FriendshipError = (typeof FriendshipError)[keyof typeof FriendshipError]["value"];
//# sourceMappingURL=FriendshipError.d.ts.map