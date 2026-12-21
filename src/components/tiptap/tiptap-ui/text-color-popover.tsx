"use client";

import { useId, useRef, useState } from "react";
import { useCurrentEditor, useEditorState } from "@tiptap/react";
import type { SelectionBookmark } from "@tiptap/pm/state";
import { Check, Type } from "lucide-react";
import { Button } from "@/components/tiptap/tiptap-ui-primitive/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/tiptap/tiptap-ui-primitive/popover";

const colors = [
    ["Black", "#111827"], ["Slate", "#475569"], ["Red", "#b91c1c"], ["Orange", "#c2410c"],
    ["Gold", "#854d0e"], ["Green", "#166534"], ["Blue", "#1d4ed8"], ["Purple", "#7e22ce"],
    ["White", "#ffffff"], ["Light gray", "#cbd5e1"], ["Light red", "#fca5a5"], ["Light orange", "#fdba74"],
    ["Light gold", "#fde68a"], ["Light green", "#86efac"], ["Light blue", "#93c5fd"], ["Light purple", "#d8b4fe"],
] as const;

const parseColor = (value: string) => /^#?[\da-f]{6}$/i.test(value.trim()) ? `#${value.trim().replace(/^#/, "")}` : null;

export function TextColorPopover() {
    const { editor } = useCurrentEditor();
    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            color: String(editor?.getAttributes("textStyle").color ?? ""),
            disabled: !editor?.isEditable || editor.isActive("codeBlock") || editor.isActive("code"),
        }),
    });
    const id = useId();
    const selection = useRef<SelectionBookmark | null>(null);
    const restoreFocus = useRef(false);
    const [open, setOpen] = useState(false);
    const [custom, setCustom] = useState("#1d4ed8");
    const customColor = parseColor(custom);

    const apply = (color?: string) => {
        if (!editor) return;
        const chain = editor.chain().focus().command(({ tr }) => {
            if (selection.current) tr.setSelection(selection.current.resolve(tr.doc));
            return true;
        });
        if (color) chain.setColor(color).run();
        else chain.unsetColor().run();
        setOpen(false);
    };

    return (
        <Popover open={open} onOpenChange={(value) => {
            if (value && editor) {
                selection.current = editor.state.selection.getBookmark();
                restoreFocus.current = false;
                setCustom(parseColor(editorState?.color ?? "") ?? "#1d4ed8");
            }
            setOpen(value);
        }}>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    aria-label="Text color"
                    tooltip="Text color"
                    disabled={editorState?.disabled ?? true}
                    className="relative"
                    onMouseDown={(event) => event.preventDefault()}
                >
                    <Type className="tiptap-button-icon" />
                    <span className="pointer-events-none absolute bottom-1 h-0.5 w-4 rounded-sm" style={{ backgroundColor: editorState?.color || "currentColor" }} />
                </Button>
            </PopoverTrigger>
            <PopoverContent
                aria-label="Text colors"
                align="start"
                className="z-60! w-72 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg"
                onEscapeKeyDown={() => { restoreFocus.current = true; }}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    if (restoreFocus.current && editor) editor.commands.focus();
                }}
            >
                <p className="mb-2 text-sm font-medium">Text color</p>
                <button type="button" onClick={() => apply()} className="mb-3 flex w-full items-center justify-between rounded-md px-2 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
                    Automatic {!editorState?.color && <Check size={16} />}
                </button>
                <div
                    role="group"
                    aria-label="Preset text colors"
                    className="grid grid-cols-8 gap-1.5"
                    onKeyDown={(event) => {
                        const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
                        if (offset === undefined) return;
                        const buttons = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
                        const index = buttons.indexOf(event.target as HTMLButtonElement);
                        if (index < 0) return;
                        event.preventDefault();
                        buttons[(index + offset + buttons.length) % buttons.length]?.focus();
                    }}
                >
                    {colors.map(([name, value]) => (
                        <button
                            key={value}
                            type="button"
                            title={name}
                            aria-label={`${name} text color`}
                            aria-pressed={editorState?.color.toLowerCase() === value}
                            onClick={() => apply(value)}
                            className="aspect-square w-full rounded border border-border outline-none ring-offset-2 ring-offset-popover hover:ring-1 hover:ring-ring focus-visible:ring-2 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-ring"
                            style={{ backgroundColor: value }}
                        />
                    ))}
                </div>
                <form className="mt-4 border-t border-border pt-3" onSubmit={(event) => { event.preventDefault(); if (customColor) apply(customColor); }}>
                    <label htmlFor={id} className="mb-2 block text-sm font-medium">Custom color</label>
                    <div className="flex items-center gap-2">
                        <input type="color" aria-label="Choose custom text color" value={customColor ?? "#1d4ed8"} onChange={(event) => setCustom(event.target.value)} className="h-9 w-9 shrink-0 cursor-pointer rounded border border-input bg-background p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                        <input id={id} value={custom} onChange={(event) => setCustom(event.target.value)} spellCheck={false} maxLength={7} aria-invalid={!customColor} className="h-9 min-w-0 flex-1 rounded-md border border-input bg-background px-2 font-mono text-sm caret-current outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                        <button type="submit" disabled={!customColor} className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40">Apply</button>
                    </div>
                    {!customColor && <p className="mt-2 text-xs text-red-700 dark:text-red-300">Use a six-digit hex color, such as #1d4ed8.</p>}
                </form>
            </PopoverContent>
        </Popover>
    );
}
