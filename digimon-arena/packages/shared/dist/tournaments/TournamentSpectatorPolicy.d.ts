export declare const TournamentSpectatorPolicy: {
    readonly NOBODY: {
        readonly name: "NOBODY";
        readonly value: "nobody";
        readonly labelKey: "tournaments.spectators.policy.nobody";
        readonly descriptionKey: "tournaments.spectators.policy.nobodyHelp";
    };
    readonly ALLOWLIST: {
        readonly name: "ALLOWLIST";
        readonly value: "allowlist";
        readonly labelKey: "tournaments.spectators.policy.allowlist";
        readonly descriptionKey: "tournaments.spectators.policy.allowlistHelp";
    };
    readonly SIGNED_IN: {
        readonly name: "SIGNED_IN";
        readonly value: "signed_in";
        readonly labelKey: "tournaments.spectators.policy.signedIn";
        readonly descriptionKey: "tournaments.spectators.policy.signedInHelp";
    };
};
export type TournamentSpectatorPolicy = (typeof TournamentSpectatorPolicy)[keyof typeof TournamentSpectatorPolicy]["value"];
//# sourceMappingURL=TournamentSpectatorPolicy.d.ts.map