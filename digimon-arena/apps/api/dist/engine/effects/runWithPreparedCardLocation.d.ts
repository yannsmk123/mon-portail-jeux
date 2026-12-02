import type { GameState } from "@aegis/shared/schema/GameState";
type RunWithPreparedCardLocationParams<T> = {
    state: GameState;
    execute: () => T;
};
export declare function runWithPreparedCardLocation<T>({ state, execute }: RunWithPreparedCardLocationParams<T>): T;
export {};
//# sourceMappingURL=runWithPreparedCardLocation.d.ts.map