import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Marked } from "marked";
import { generateJSON } from "@tiptap/core";
import { createEditorExtensions } from "./editor-extensions";
import { findMathExpressions, normalizeMathContent } from "./math-content";
import type { JSONContent } from "@tiptap/core";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

const escapeAttribute = (value: string) => value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]!);

// Tokenize math before Markdown can treat LaTeX backslashes or underscores as formatting.
// Marked still handles code fences/spans, so their dollar signs remain literal.
const markdownParser = new Marked({
    walkTokens(token) {
        if (token.type !== "list_item" || !token.tokens) return;
        const tokens = token.tokens;
        const first = tokens.find((child) => child.type !== "space");
        // A Tiptap list item must start with a paragraph. A bare display-math
        // element would otherwise be parsed outside the list and split it.
        if (first?.type === "blockMath") {
            const index = tokens.indexOf(first);
            tokens[index] = {
                type: "paragraph", raw: first.raw, text: first.raw,
                tokens: [{ ...first, type: "inlineMath" }],
            };
        }
    },
    renderer: {
        text(token) {
            // Retain the escape so later JSON normalization cannot mistake a price for math.
            return token.type === "escape" && token.text === "$" ? "\\$" : false;
        },
    },
    extensions: [
        {
            name: "blockMath",
            level: "block",
            start: (source) => source.match(/(?:^|\n) {0,3}\$\$(?!\$)/)?.index,
            tokenizer(source) {
                const indent = source.match(/^ {0,3}(?=\$\$(?!\$))/)?.[0];
                if (indent === undefined) return;
                const expression = findMathExpressions(source)[0];
                if (!expression?.display || expression.from !== indent.length ||
                    !/^[ \t]*(?:\n|$)/.test(source.slice(expression.to))) return;
                return { type: "blockMath", raw: source.slice(0, expression.to), latex: expression.latex };
            },
            renderer: (token) => `<div data-type="block-math" data-latex="${escapeAttribute(String(token.latex))}"></div>\n`,
        },
        {
            name: "inlineMath",
            level: "inline",
            start: (source) => findMathExpressions(source)[0]?.from,
            tokenizer(source) {
                if (!source.startsWith("$")) return;
                const expression = findMathExpressions(source)[0];
                if (!expression || expression.from !== 0) return;
                return { type: "inlineMath", raw: source.slice(0, expression.to), latex: expression.latex };
            },
            renderer: (token) => `<span data-type="inline-math" data-latex="${escapeAttribute(String(token.latex))}"></span>`,
        },
    ],
});

const markdownExtensions = createEditorExtensions();

export async function markdownToTiptap(
    markdown: string,
): Promise<JSONContent> {
    const html = await markdownParser.parse(markdown);
    return normalizeMathContent(generateJSON(html, markdownExtensions));
}

type TiptapNode = {
    text?: string;
    content?: TiptapNode[];
};

export function extractText(node?: TiptapNode): string {
    if (!node) return "";
    if (node.text) return node.text;

    if (!node.content || node.content.length === 0) return "";

    // Concatenate text from all child nodes
    return extractText(node.content[0]);
}
