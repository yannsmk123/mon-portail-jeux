import { Zone } from "@aegis/shared/schema/enums";
export function hasUnsupportedReplayDeterminization(event) {
    if (event.kind !== "cardsMoved")
        return false;
    return event.to === Zone.Deck || event.to === Zone.Security || (event.to === Zone.Hand && event.from !== Zone.Deck);
}
