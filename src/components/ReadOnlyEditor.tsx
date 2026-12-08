"use client";

import { useEditor, EditorContent, type JSONContent } from "@tiptap/react";
import { useEffect, useMemo } from "react";
import { createEditorExtensions } from "@/lib/editor-extensions";
import { normalizeMathContent } from "@/lib/math-content";
import "katex/dist/katex.min.css";
import "@/components/tiptap/tiptap-node/blockquote-node/blockquote-node.scss";
import "@/components/tiptap/tiptap-node/code-block-node/code-block-node.scss";
import "@/components/tiptap/tiptap-node/horizontal-rule-node/horizontal-rule-node.scss";
import "@/components/tiptap/tiptap-node/heading-node/heading-node.scss";
import "@/components/tiptap/tiptap-node/list-node/list-node.scss";
import "@/components/tiptap/tiptap-node/paragraph-node/paragraph-node.scss";
import "@/components/tiptap/tiptap-node/image-node/image-node.scss";
import "@/components/tiptap/tiptap-node/table-node/table-node.scss";
import "@/components/tiptap/tiptap-node/math-node/math-node.scss";

export default function ReadOnlyEditor({
    content, className = "", hasTitle = true,
}: {
    content: JSONContent;
    className?: string;
    hasTitle?: boolean;
}) {
    const extensions = useMemo(() => createEditorExtensions(), []);
    const normalized = useMemo(() => normalizeMathContent(content), [content]);
    const editor = useEditor({
        editorProps: { attributes: { class: "tiptap readonly" } },
        immediatelyRender: false,
        extensions,
        content: normalized,
        editable: false,
    });

    useEffect(() => {
        if (editor && !editor.state.doc.eq(editor.schema.nodeFromJSON(normalized))) {
            editor.commands.setContent(normalized, { emitUpdate: false });
        }
    }, [normalized, editor]);

    return (
        <div className={`${className} ${hasTitle ? "pt-2" : "pt-1"} pb-1 min-w-0`}>
            <EditorContent editor={editor} />
        </div>
    );
}
