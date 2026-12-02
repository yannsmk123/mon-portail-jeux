export declare const RuntimeNodeKind: {
    readonly OBJECT: {
        readonly name: "OBJECT";
        readonly value: "object";
    };
    readonly ARRAY: {
        readonly name: "ARRAY";
        readonly value: "array";
    };
    readonly MAP: {
        readonly name: "MAP";
        readonly value: "map";
    };
    readonly SET: {
        readonly name: "SET";
        readonly value: "set";
    };
    readonly REFERENCE: {
        readonly name: "REFERENCE";
        readonly value: "reference";
    };
    readonly RESOURCE: {
        readonly name: "RESOURCE";
        readonly value: "resource";
    };
    readonly CALLBACK: {
        readonly name: "CALLBACK";
        readonly value: "callback";
    };
};
export type RuntimeNodeKind = (typeof RuntimeNodeKind)[keyof typeof RuntimeNodeKind]["value"];
//# sourceMappingURL=RuntimeNodeKind.d.ts.map