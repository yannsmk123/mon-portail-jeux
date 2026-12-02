import type { Express, Request } from "express";
import type { AuthSession } from "#api/accounts/AccountStore";
import type { ActiveMatchDirectory } from "#api/rooms/activeMatch/ActiveMatchDirectory";
import type { ActiveMatchRooms } from "#api/rooms/activeMatch/ActiveMatchRooms";
type InstallActiveMatchRoutesParams = {
    app: Express;
    session: (req: Request) => Promise<AuthSession | undefined>;
    directory?: () => ActiveMatchDirectory;
    rooms?: ActiveMatchRooms;
};
export declare function installActiveMatchRoutes({ app, session, directory, rooms, }: InstallActiveMatchRoutesParams): void;
export {};
//# sourceMappingURL=installActiveMatchRoutes.d.ts.map