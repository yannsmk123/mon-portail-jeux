import { CLIENT_ERROR_KINDS } from "#shared/clientErrors/ClientErrorKind";
export function isClientErrorKind(value) {
    return typeof value === "string" && CLIENT_ERROR_KINDS.includes(value);
}
//# sourceMappingURL=isClientErrorKind.js.map