const MAX_CAUSE_LENGTH = 120;
export function getSearchErrorCause({ error, stage }) {
    const message = error instanceof Error ? error.message : String(error);
    return `${stage}: ${message.replace(/\d+/g, "#")}`.slice(0, MAX_CAUSE_LENGTH);
}
