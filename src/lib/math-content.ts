import type { JSONContent } from "@tiptap/core";
import type { KatexOptions } from "katex";

export const MATH_RENDER_OPTIONS: KatexOptions = {
    throwOnError: false,
    trust: false,
    macros: { "\\R": "\\mathbb{R}" },
};

export interface MathExpression {
    from: number;
    to: number;
    latex: string;
    display: boolean;
}

const isEscaped = (text: string, index: number) => {
    let slashes = 0;
    while (index > 0 && text[--index] === "\\") slashes++;
    return slashes % 2 === 1;
};

const delimiterWidth = (text: string, index: number) => {
    if (text[index] !== "$" || isEscaped(text, index) || text[index - 1] === "$") return 0;
    let width = 1;
    while (text[index + width] === "$") width++;
    return width <= 2 ? width : 0;
};

/** Find paired math delimiters, leaving escaped dollars and ordinary prices alone. */
export function findMathExpressions(text: string): MathExpression[] {
    const expressions: MathExpression[] = [];
    for (let from = 0; from < text.length; from++) {
        const width = delimiterWidth(text, from);
        if (!width) continue;
        for (let end = from + width; end < text.length; end++) {
            if (!delimiterWidth(text, end)) continue;
            if (delimiterWidth(text, end) !== width) break;
            const source = text.slice(from + width, end);
            const to = end + width;
            const standalone = !text.slice(0, from).trim() && !text.slice(to).trim();
            // "$5 and $10" is a price, not a delimited formula.
            if (!source.trim() || (width === 1 && !standalone && /(^\s|\s$)/.test(source))) break;
            expressions.push({ from, to, latex: source.trim(), display: width === 2 });
            from = to - 1;
            break;
        }
    }
    return expressions;
}

/** Remove only enclosing delimiters; a literal \$ inside LaTeX stays intact. */
export function stripMathDelimiters(source: string): string {
    const text = source.trim();
    const expression = findMathExpressions(text)[0];
    return expression?.from === 0 && expression.to === text.length ? expression.latex : text;
}

const isMathText = (node: JSONContent) =>
    (node.type === "text" || node.type === "hardBreak") &&
    !node.marks?.some((mark) => mark.type === "code");

const textOf = (nodes: JSONContent[]) => nodes.map((node) =>
    node.type === "hardBreak" ? "\n" : node.text ?? "",
).join("");

const sliceText = (nodes: JSONContent[], from: number, to: number): JSONContent[] => {
    const result: JSONContent[] = [];
    let offset = 0;
    for (const node of nodes) {
        const length = node.type === "hardBreak" ? 1 : (node.text?.length ?? 0);
        const start = Math.max(0, from - offset);
        const end = Math.min(length, to - offset);
        if (end > start) result.push(node.type === "hardBreak"
            ? node
            : { ...node, text: node.text!.slice(start, end) });
        offset += length;
    }
    return result;
};

const normalizeText = (nodes: JSONContent[]): JSONContent[] => {
    const text = textOf(nodes);
    const expressions = findMathExpressions(text);
    if (!expressions.length) return nodes;
    const result: JSONContent[] = [];
    let offset = 0;
    for (const expression of expressions) {
        result.push(...sliceText(nodes, offset, expression.from));
        const marks = sliceText(nodes, expression.from, expression.from + 1)[0]?.marks;
        result.push({
            type: "inlineMath",
            attrs: { latex: expression.latex },
            ...(marks?.length ? { marks } : {}),
        });
        offset = expression.to;
    }
    result.push(...sliceText(nodes, offset, text.length));
    return result;
};

const paragraphText = (node: JSONContent): string | null =>
    node.type === "paragraph" && node.content?.every(isMathText)
        ? textOf(node.content)
        : node.type === "paragraph" && !node.content?.length ? "" : null;

/** Convert strings to Tiptap math nodes without losing surrounding formatting or code. */
export function normalizeMathContent(document: JSONContent): JSONContent {
    const normalizeChildren = (children: JSONContent[], parentType?: string): JSONContent[] => {
        const result: JSONContent[] = [];
        for (let index = 0; index < children.length; index++) {
            const first = paragraphText(children[index]);
            const keepParagraph = index === 0 && (parentType === "listItem" || parentType === "taskItem");
            // Plain-text paste may put each line of $$ ... $$ in its own paragraph.
            if (first?.trimStart().startsWith("$$") && !findMathExpressions(first).length) {
                let source = first;
                let converted = false;
                for (let end = index + 1; end < children.length; end++) {
                    const next = paragraphText(children[end]);
                    if (next === null) break;
                    source += "\n" + next;
                    const expression = findMathExpressions(source)[0];
                    if (!expression) continue;
                    if (expression.display && !source.slice(0, expression.from).trim() && !source.slice(expression.to).trim()) {
                        const math = { type: keepParagraph ? "inlineMath" : "blockMath", attrs: { latex: expression.latex } };
                        result.push(keepParagraph ? { ...children[index], content: [math] } : math);
                        index = end;
                        converted = true;
                    }
                    break;
                }
                if (converted) continue;
            }
            result.push(normalizeNode(children[index], keepParagraph));
        }
        return result;
    };

    const normalizeNode = (node: JSONContent, keepParagraph = false): JSONContent => {
        if (node.type === "codeBlock" || node.marks?.some((mark) => mark.type === "code")) return node;
        if (node.type === "inlineMath" || node.type === "blockMath") return {
            ...node,
            attrs: { ...node.attrs, latex: stripMathDelimiters(String(node.attrs?.latex ?? "")) },
        };
        if (node.type === "paragraph" || node.type === "heading") {
            const children = node.content ?? [];
            const text = paragraphText(node);
            const expression = text === null ? undefined : findMathExpressions(text)[0];
            if (node.type === "paragraph" && !keepParagraph && expression?.display &&
                !text!.slice(0, expression.from).trim() && !text!.slice(expression.to).trim()) {
                return { type: "blockMath", attrs: { latex: expression.latex } };
            }
            const content: JSONContent[] = [];
            let run: JSONContent[] = [];
            const flush = () => { content.push(...normalizeText(run)); run = []; };
            for (const child of children) {
                if (isMathText(child)) run.push(child);
                else { flush(); content.push(normalizeNode(child)); }
            }
            flush();
            return { ...node, ...(content.length ? { content } : {}) };
        }
        return node.content ? { ...node, content: normalizeChildren(node.content, node.type) } : node;
    };

    return normalizeNode(document);
}
