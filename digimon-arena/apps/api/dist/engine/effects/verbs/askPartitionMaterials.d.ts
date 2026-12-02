type Params = {
    assignments: readonly (readonly string[])[];
    required: boolean;
    confirm: (assignment: readonly string[]) => Promise<boolean>;
    choose: (assignments: readonly (readonly string[])[], min: number) => Promise<readonly string[]>;
};
export declare function askPartitionMaterials({ assignments, required, confirm, choose, }: Params): Promise<string[] | undefined>;
export {};
//# sourceMappingURL=askPartitionMaterials.d.ts.map