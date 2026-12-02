import { preparedCardLocation } from "#api/engine/effects/preparedCardLocation";
export function runWithPreparedCardLocation({ state, execute }) {
    const previousState = preparedCardLocation.state;
    const previousId = preparedCardLocation.instanceId;
    const previousLocation = preparedCardLocation.location;
    preparedCardLocation.state = state;
    preparedCardLocation.instanceId = undefined;
    preparedCardLocation.location = undefined;
    try {
        return execute();
    }
    finally {
        preparedCardLocation.state = previousState;
        preparedCardLocation.instanceId = previousId;
        preparedCardLocation.location = previousLocation;
    }
}
