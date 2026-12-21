import { Extension, InputRule } from "@tiptap/core";
import { Fragment, Slice } from "@tiptap/pm/model";
import { Plugin } from "@tiptap/pm/state";
import { findMathExpressions, normalizeMathContent } from "@/lib/math-content";

export const CustomMathDelimiters = Extension.create({
    name: "customMathDelimiters",
    priority: 1000,

    addInputRules() {
        return [new InputRule({
            find: (text) => {
                const expression = findMathExpressions(text).at(-1);
                if (!expression || expression.to !== text.length) return null;
                return {
                    index: expression.from,
                    text: text.slice(expression.from),
                    data: { latex: expression.latex, display: expression.display },
                };
            },
            handler: ({ state, range, match }) => {
                const { tr } = state;
                const $from = state.doc.resolve(range.from);
                const blockMath = this.editor.schema.nodes.blockMath;
                const consumesParagraph = $from.parent.type.name === "paragraph" &&
                    range.from === $from.start() && range.to === $from.end();
                if (match.data?.display && consumesParagraph &&
                    $from.node(-1).canReplaceWith($from.index(-1), $from.indexAfter(-1), blockMath)) {
                    tr.replaceWith($from.before(), $from.after(), blockMath.create({ latex: match.data.latex }));
                } else {
                    tr.replaceWith(range.from, range.to, this.editor.schema.nodes.inlineMath.create(
                        { latex: match.data?.latex }, null, $from.marks(),
                    ));
                }
            },
        })];
    },

    addProseMirrorPlugins() {
        return [new Plugin({
            props: {
                transformPasted: (slice, view) => {
                    const { $from } = view.state.selection;
                    if ($from.parent.type.spec.code ||
                        (view.state.storedMarks ?? $from.marks()).some((mark) => mark.type.spec.code)) return slice;

                    const inline = slice.content.firstChild?.isInline;
                    const nodes = slice.content.toJSON() ?? [];
                    const normalized = normalizeMathContent({
                        type: "doc",
                        content: inline ? [{ type: "paragraph", content: nodes }] : nodes,
                    });
                    const children = inline && normalized.content?.length === 1 && normalized.content[0].type === "paragraph"
                        ? normalized.content[0].content ?? []
                        : normalized.content ?? [];
                    const content = Fragment.fromJSON(view.state.schema, children);
                    if (content.eq(slice.content)) return slice;
                    const maxOpen = Slice.maxOpen(content);
                    return new Slice(content, Math.min(slice.openStart, maxOpen.openStart), Math.min(slice.openEnd, maxOpen.openEnd));
                },
            },
        })];
    },
});
