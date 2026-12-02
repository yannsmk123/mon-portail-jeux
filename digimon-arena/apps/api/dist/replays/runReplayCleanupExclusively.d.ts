import type { Pool } from "pg";
export declare function runReplayCleanupExclusively(pool: Pool, cleanup: () => Promise<void>): Promise<boolean>;
//# sourceMappingURL=runReplayCleanupExclusively.d.ts.map