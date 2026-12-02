import { readFileSync } from "node:fs";
let acceptsRoomCreation = () => true;
let drainStartedAt;
/** Both HTTP matchmaking and internal tournament room creation use this gate. */
export function setRoomCreationAdmission(check) {
    acceptsRoomCreation = check;
    drainStartedAt = undefined;
}
export function canCreateRoom() {
    const accepting = acceptsRoomCreation();
    drainStartedAt = accepting ? undefined : (drainStartedAt ?? Date.now());
    return accepting;
}
export function deploymentDrainStartedAt() {
    canCreateRoom();
    return drainStartedAt;
}
/** Directory-mounted manifest survives atomic replacement and process restarts. */
export function isActiveDeploymentSlot(path, slot) {
    try {
        const manifest = JSON.parse(readFileSync(path, "utf8"));
        return manifest.active?.slot === slot;
    }
    catch {
        return false;
    }
}
