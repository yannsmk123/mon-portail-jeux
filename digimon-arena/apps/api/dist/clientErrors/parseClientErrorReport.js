import { isClientErrorKind } from "@aegis/shared/clientErrors/isClientErrorKind";
import { MAX_CLIENT_ERROR_ID, MAX_CLIENT_ERROR_MESSAGE, MAX_CLIENT_ERROR_RELEASE, MAX_CLIENT_ERROR_ROUTE, MAX_CLIENT_ERROR_SIGNATURE, MAX_CLIENT_ERROR_STACK, MAX_CLIENT_ERROR_USER_AGENT, } from "@aegis/shared/clientErrors/clientErrorLimits";
const ID_PATTERN = /^[A-Za-z0-9_-]+$/;
const RELEASE_PATTERN = /^[A-Za-z0-9._-]+$/;
function isText(value, { maxLength, allowEmpty }) {
    return typeof value === "string" && value.length <= maxLength && (allowEmpty || value.trim() !== "");
}
function isOptionalId(value) {
    return (value === undefined ||
        (isText(value, { maxLength: MAX_CLIENT_ERROR_ID, allowEmpty: false }) && ID_PATTERN.test(value)));
}
function isTimestamp(value) {
    return typeof value === "string" && value.length <= 40 && Number.isFinite(Date.parse(value));
}
function readBody(body) {
    if (typeof body === "string") {
        try {
            return readBody(JSON.parse(body));
        }
        catch {
            return undefined;
        }
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return undefined;
    }
    return body;
}
export function parseClientErrorReport(body) {
    const input = readBody(body);
    if (!input) {
        return { error: "invalid_body" };
    }
    const { kind, message, stack, signature, release, route, roomId, matchId, userAgent, occurredAt } = input;
    if (!isClientErrorKind(kind)) {
        return { error: "invalid_kind" };
    }
    if (!isText(message, { maxLength: MAX_CLIENT_ERROR_MESSAGE, allowEmpty: false })) {
        return { error: "invalid_message" };
    }
    if (!isText(stack, { maxLength: MAX_CLIENT_ERROR_STACK, allowEmpty: true })) {
        return { error: "invalid_stack" };
    }
    if (!isText(signature, { maxLength: MAX_CLIENT_ERROR_SIGNATURE, allowEmpty: false })) {
        return { error: "invalid_signature" };
    }
    if (!isText(release, { maxLength: MAX_CLIENT_ERROR_RELEASE, allowEmpty: false }) || !RELEASE_PATTERN.test(release)) {
        return { error: "invalid_release" };
    }
    if (!isText(route, { maxLength: MAX_CLIENT_ERROR_ROUTE, allowEmpty: true })) {
        return { error: "invalid_route" };
    }
    if (!isOptionalId(roomId)) {
        return { error: "invalid_room_id" };
    }
    if (!isOptionalId(matchId)) {
        return { error: "invalid_match_id" };
    }
    if (!isText(userAgent, { maxLength: MAX_CLIENT_ERROR_USER_AGENT, allowEmpty: true })) {
        return { error: "invalid_user_agent" };
    }
    if (!isTimestamp(occurredAt)) {
        return { error: "invalid_occurred_at" };
    }
    return {
        report: {
            kind,
            message,
            stack,
            signature,
            release,
            route,
            ...(roomId === undefined ? {} : { roomId }),
            ...(matchId === undefined ? {} : { matchId }),
            userAgent,
            occurredAt,
        },
    };
}
