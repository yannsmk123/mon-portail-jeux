type Params = {
    spareCores: number;
    maxThrottledShare: number;
    minSampleWindowMs: number;
    maxSampleWindowMs: number;
    hostLoadPerCore: number;
    cgroupDirectory?: string;
    readFile?: (path: string) => string;
    hostCores?: () => number;
    hostLoad?: () => number;
    now?: () => number;
};
export declare function createCgroupCpuBusyCheck({ spareCores, maxThrottledShare, minSampleWindowMs, maxSampleWindowMs, hostLoadPerCore, cgroupDirectory, readFile, hostCores, hostLoad, now, }: Params): () => boolean;
export {};
//# sourceMappingURL=createCgroupCpuBusyCheck.d.ts.map