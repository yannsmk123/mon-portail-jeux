import { promisify } from "node:util";
import { gzip } from "node:zlib";
const compress = promisify(gzip);
export async function replayDownload(file, seat) {
    return {
        kind: "ready",
        summary: file.summary,
        viewerSeat: seat,
        data: (await compress(file.json)).toString("base64"),
    };
}
