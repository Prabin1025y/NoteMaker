"use client";

import { SimpleEditor } from "@/components/tiptap/tiptap-templates/simple/simple-editor";
import { getTableStyle, type TableState } from "@/lib/table-content";

interface EditableTableProps {
    onChangeHandler: (content: TableState) => void;
    initialContent: TableState;
    toolbarTarget?: HTMLDivElement | null;
    colorOptionId: number;
    inline?: boolean;
}

export default function EditableTable({
    onChangeHandler, initialContent, toolbarTarget, colorOptionId, inline = false,
}: EditableTableProps) {
    return (
        <div className="ds-table-surface min-w-0" style={getTableStyle(colorOptionId)}>
            <SimpleEditor
                initialContent={initialContent}
                onChange={onChangeHandler}
                toolbarTarget={toolbarTarget}
                inline={inline}
                tableOnly
            />
        </div>
    );
}
