import { Node } from "@tiptap/core";
import { AllSelection } from "@tiptap/pm/state";
import { CellSelection, TableMap } from "@tiptap/pm/tables";
import { StarterKit } from "@tiptap/starter-kit";
import { TaskItem, TaskList } from "@tiptap/extension-list";
import { TextAlign } from "@tiptap/extension-text-align";
import { Typography } from "@tiptap/extension-typography";
import { Highlight } from "@tiptap/extension-highlight";
import { Subscript } from "@tiptap/extension-subscript";
import { Superscript } from "@tiptap/extension-superscript";
import { TextStyle, Color } from "@tiptap/extension-text-style";
import { TableKit } from "@tiptap/extension-table";
import { Selection } from "@tiptap/extensions";
import Image from "@tiptap/extension-image";
import Mathematics from "@tiptap/extension-mathematics";
import { HorizontalRule } from "@/components/tiptap/tiptap-node/horizontal-rule-node/horizontal-rule-node-extension";
import { EditorShortcuts } from "@/components/tiptap/tiptap-extension/CustomShhortcuts";
import { CustomMathDelimiters } from "@/components/tiptap/tiptap-extension/CustomMathDelimeters";
import { MATH_RENDER_OPTIONS } from "./math-content";

export interface MathEditTarget {
    type: "inlineMath" | "blockMath";
    pos: number;
    latex: string;
}

const TableDocument = Node.create({
    name: "doc",
    priority: 1100,
    topNode: true,
    content: "table",
    addKeyboardShortcuts() {
        const clearCells = () => {
            const { selection, doc } = this.editor.state;
            if (selection instanceof CellSelection) return this.editor.commands.deleteSelection();
            if (selection instanceof AllSelection && doc.firstChild?.type.name === "table") {
                const map = TableMap.get(doc.firstChild);
                return this.editor.chain().setCellSelection({
                    anchorCell: 1 + map.map[0], headCell: 1 + map.map[map.map.length - 1],
                }).deleteSelection().run();
            }
            return false;
        };
        return { Backspace: clearCells, Delete: clearCells, "Mod-Backspace": clearCells, "Mod-Delete": clearCells };
    },
});

/** One schema for editing, reading, and compiling AI/Markdown content. */
export function createEditorExtensions({
    editable = false,
    tableOnly = false,
    onMathClick,
}: {
    editable?: boolean;
    tableOnly?: boolean;
    onMathClick?: (target: MathEditTarget) => void;
} = {}) {
    return [
        StarterKit.configure({
            document: tableOnly ? false : undefined,
            horizontalRule: false,
            link: { openOnClick: false, enableClickSelection: true },
        }),
        ...(tableOnly ? [TableDocument] : []),
        Mathematics.configure({
            katexOptions: MATH_RENDER_OPTIONS,
            inlineOptions: {
                onClick: editable && onMathClick ? (node, pos) => onMathClick({
                    type: "inlineMath", pos, latex: String(node.attrs.latex),
                }) : undefined,
            },
            blockOptions: {
                onClick: editable && onMathClick ? (node, pos) => onMathClick({
                    type: "blockMath", pos, latex: String(node.attrs.latex),
                }) : undefined,
            },
        }),
        CustomMathDelimiters,
        TableKit.configure({
            table: { resizable: editable, cellMinWidth: 100, handleWidth: 6, renderWrapper: true },
        }),
        TextStyle,
        Color,
        HorizontalRule,
        TextAlign.configure({ types: ["heading", "paragraph"] }),
        TaskList,
        TaskItem.configure({ nested: true }),
        Highlight.configure({ multicolor: true }),
        Typography,
        Superscript,
        Subscript,
        Selection,
        ...(editable ? [EditorShortcuts] : []),
        Image.configure({
            resize: editable ? {
                enabled: true,
                directions: ["top", "bottom", "left", "right"],
                minWidth: 50,
                minHeight: 50,
                alwaysPreserveAspectRatio: true,
            } : false,
        }),
    ];
}
