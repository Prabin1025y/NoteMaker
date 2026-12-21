"use client";

import { useRef } from "react";
import { useCurrentEditor, useEditorState } from "@tiptap/react";
import type { SelectionBookmark } from "@tiptap/pm/state";
import { CellSelection, TableMap } from "@tiptap/pm/tables";
import { ChevronDown, Table2 } from "lucide-react";
import { Button } from "@/components/tiptap/tiptap-ui-primitive/button";
import {
    DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem,
    DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/tiptap/tiptap-ui-primitive/dropdown-menu";

type TableCommand = "addRowBefore" | "addRowAfter" | "deleteRow" | "addColumnBefore" | "addColumnAfter" |
    "deleteColumn" | "toggleHeaderRow" | "toggleHeaderColumn" | "mergeCells" | "splitCell" | "deleteTable";

export function TableMenu({ tableOnly = false }: { tableOnly?: boolean }) {
    const { editor } = useCurrentEditor();
    const bookmark = useRef<SelectionBookmark | null>(null);
    const restoreFocus = useRef(false);
    const state = useEditorState({
        editor,
        selector: ({ editor }) => {
            if (!editor) return null;
            const { selection } = editor.state;
            const { $from } = selection;
            let depth = $from.depth;
            while (depth > 0 && $from.node(depth).type.name !== "table") depth--;
            if (depth === 0) return { inTable: false, deleteRow: false, deleteColumn: false, merge: false, split: false, headerRow: false, headerColumn: false };
            const table = $from.node(depth);
            const map = TableMap.get(table);
            const start = $from.start(depth);
            const rectangle = selection instanceof CellSelection ? map.rectBetween(
                selection.$anchorCell.pos - start, selection.$headCell.pos - start,
            ) : { top: 0, bottom: 1, left: 0, right: 1 };
            return {
                inTable: true,
                deleteRow: editor.can().deleteRow() && (!tableOnly || rectangle.bottom - rectangle.top < map.height),
                deleteColumn: editor.can().deleteColumn() && (!tableOnly || rectangle.right - rectangle.left < map.width),
                merge: editor.can().mergeCells(),
                split: editor.can().splitCell(),
                headerRow: !!table.firstChild && Array.from({ length: table.firstChild.childCount }, (_, index) => table.firstChild!.child(index).type.name === "tableHeader").every(Boolean),
                headerColumn: Array.from({ length: table.childCount }, (_, index) => table.child(index).firstChild?.type.name === "tableHeader").every(Boolean),
            };
        },
    });

    const run = (command: TableCommand | "insertTable") => {
        if (!editor) return;
        const chain = editor.chain().focus().command(({ tr }) => {
            if (bookmark.current) tr.setSelection(bookmark.current.resolve(tr.doc));
            return true;
        });
        if (command === "insertTable") chain.insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
        else chain[command]().run();
    };

    return (
        <DropdownMenu modal={false} onOpenChange={(open) => {
            if (open && editor) {
                bookmark.current = editor.state.selection.getBookmark();
                restoreFocus.current = false;
            }
        }}>
            <DropdownMenuTrigger asChild>
                <Button type="button" variant="ghost" aria-label="Table actions" tooltip="Table actions" disabled={!editor?.isEditable} onMouseDown={(event) => event.preventDefault()}>
                    <Table2 className="tiptap-button-icon" />
                    {tableOnly && <span className="tiptap-button-text">Table</span>}
                    <ChevronDown className="tiptap-button-dropdown-small" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                aria-label="Table actions"
                className="z-60! min-w-48 border border-border bg-popover! text-popover-foreground!"
                onEscapeKeyDown={() => { restoreFocus.current = true; }}
                onCloseAutoFocus={(event) => { event.preventDefault(); if (restoreFocus.current) editor?.commands.focus(); }}
            >
                {!state?.inTable ? <DropdownMenuItem onSelect={() => run("insertTable")}>Insert table</DropdownMenuItem> : <>
                    <DropdownMenuLabel>Rows</DropdownMenuLabel>
                    <DropdownMenuItem onSelect={() => run("addRowBefore")}>Add row above</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => run("addRowAfter")}>Add row below</DropdownMenuItem>
                    <DropdownMenuItem disabled={!state.deleteRow} variant="destructive" onSelect={() => run("deleteRow")}>Delete row</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Columns</DropdownMenuLabel>
                    <DropdownMenuItem onSelect={() => run("addColumnBefore")}>Add column left</DropdownMenuItem>
                    <DropdownMenuItem onSelect={() => run("addColumnAfter")}>Add column right</DropdownMenuItem>
                    <DropdownMenuItem disabled={!state.deleteColumn} variant="destructive" onSelect={() => run("deleteColumn")}>Delete column</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuCheckboxItem checked={state.headerRow} onCheckedChange={() => run("toggleHeaderRow")}>Header row</DropdownMenuCheckboxItem>
                    <DropdownMenuCheckboxItem checked={state.headerColumn} onCheckedChange={() => run("toggleHeaderColumn")}>Header column</DropdownMenuCheckboxItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem disabled={!state.merge} onSelect={() => run("mergeCells")}>Merge cells</DropdownMenuItem>
                    <DropdownMenuItem disabled={!state.split} onSelect={() => run("splitCell")}>Split cell</DropdownMenuItem>
                    {!tableOnly && <><DropdownMenuSeparator /><DropdownMenuItem variant="destructive" onSelect={() => run("deleteTable")}>Delete table</DropdownMenuItem></>}
                </>}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
