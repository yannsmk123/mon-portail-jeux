/** Both HTTP matchmaking and internal tournament room creation use this gate. */
export declare function setRoomCreationAdmission(check: () => boolean): void;
export declare function canCreateRoom(): boolean;
export declare function deploymentDrainStartedAt(): number | undefined;
/** Directory-mounted manifest survives atomic replacement and process restarts. */
export declare function isActiveDeploymentSlot(path: string, slot: string): boolean;
//# sourceMappingURL=admission.d.ts.map