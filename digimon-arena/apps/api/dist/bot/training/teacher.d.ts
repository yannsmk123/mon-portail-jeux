import type { Intent } from "@aegis/shared";
import type { TrainingWindow } from "./policy.js";
/** Map a demonstration onto the unchanged legal action space; unavailable labels stay explicit. */
export declare function teacherActionIndex(window: TrainingWindow, intent: Intent, originatingIntent?: Intent): number | undefined;
//# sourceMappingURL=teacher.d.ts.map