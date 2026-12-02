import { parseDeckGuideInline } from "#shared/decks/guide/parseDeckGuideInline";
export function parseDeckGuide({ guide }) {
    const blocks = [];
    let paragraph = [];
    function flushParagraph() {
        if (paragraph.length) {
            blocks.push({ kind: "paragraph", children: parseDeckGuideInline({ text: paragraph.join(" ") }) });
            paragraph = [];
        }
    }
    let list;
    for (const line of guide.replace(/\r\n?/g, "\n").split("\n")) {
        if (/^[-*] /.test(line)) {
            flushParagraph();
            if (!list) {
                list = { kind: "list", items: [] };
                blocks.push(list);
            }
            list.items.push(parseDeckGuideInline({ text: line.slice(2) }));
            continue;
        }
        list = undefined;
        if (line.startsWith("## ")) {
            flushParagraph();
            blocks.push({ kind: "heading", children: parseDeckGuideInline({ text: line.slice(3) }) });
        }
        else if (!line.trim()) {
            flushParagraph();
        }
        else {
            paragraph.push(line);
        }
    }
    flushParagraph();
    return blocks;
}
//# sourceMappingURL=parseDeckGuide.js.map