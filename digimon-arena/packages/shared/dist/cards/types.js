import { CardKind } from "../schema/enums.js";
/** Convenience predicates derived from `kinds`. */
export const isDigimon = (def) => def.kinds.includes(CardKind.Digimon);
export const isTamer = (def) => def.kinds.includes(CardKind.Tamer);
export const isOption = (def) => def.kinds.includes(CardKind.Option);
export const isDigiEgg = (def) => def.kinds.includes(CardKind.DigiEgg);
//# sourceMappingURL=types.js.map