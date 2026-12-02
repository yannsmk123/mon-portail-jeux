import { ConnectionErrorCode } from "#shared/protocol/ConnectionErrorCode";
export function getConnectionErrorCode({ code }) {
    return Object.values(ConnectionErrorCode).find((entry) => entry.value === code || entry.codes.some((candidate) => candidate === code))?.value;
}
//# sourceMappingURL=getConnectionErrorCode.js.map