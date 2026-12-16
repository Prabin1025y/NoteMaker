"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { X } from "lucide-react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { Button } from "@/components/ui/button";
import { MATH_RENDER_OPTIONS, stripMathDelimiters } from "@/lib/math-content";
import { EditorialThemeScope } from "@/components/editorial/EditorialWorld";

interface MathEditorDialogProps {
    latex: string;
    display?: boolean;
    onSave: (latex: string) => void;
    onClose: () => void;
    onRestoreFocus: () => void;
}

export default function MathEditorDialog({
    latex, display = false, onSave, onClose, onRestoreFocus,
}: MathEditorDialogProps) {
    const id = useId();
    const input = useRef<HTMLTextAreaElement>(null);
    const [source, setSource] = useState(() => stripMathDelimiters(latex));
    const normalized = stripMathDelimiters(source);
    const preview = useMemo(() => {
        if (!normalized) return { html: "", error: "" };
        try {
            return {
                html: katex.renderToString(normalized, { ...MATH_RENDER_OPTIONS, displayMode: display, throwOnError: true }),
                error: "",
            };
        } catch (error) {
            const message = error instanceof Error ? error.message.replace(/^KaTeX parse error:\s*/, "") : "Check the LaTeX syntax.";
            return { html: "", error: message };
        }
    }, [display, normalized]);
    const canSave = !!normalized && !preview.error;
    const save = () => { if (canSave) onSave(normalized); };

    return (
        <Dialog.Root open onOpenChange={(open) => { if (!open) onClose(); }}>
            <Dialog.Portal>
                <EditorialThemeScope>
                    <Dialog.Overlay className="fixed inset-0 z-70 bg-black/40" />
                <Dialog.Content
                    className="note-editor-canvas fixed left-1/2 top-1/2 z-80 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-lg border border-border bg-card p-5 text-foreground shadow-xl sm:p-6"
                    onOpenAutoFocus={(event) => { event.preventDefault(); input.current?.focus(); }}
                    onCloseAutoFocus={(event) => { event.preventDefault(); onRestoreFocus(); }}
                    onEscapeKeyDown={(event) => { event.preventDefault(); event.stopPropagation(); onClose(); }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
                            event.preventDefault();
                            event.stopPropagation();
                            save();
                        }
                    }}
                >
                    <div className="flex items-center justify-between gap-3">
                        <Dialog.Title className="text-lg font-semibold">Edit formula</Dialog.Title>
                        <Dialog.Close asChild>
                            <Button type="button" variant="ghost" size="icon" aria-label="Close formula editor"><X /></Button>
                        </Dialog.Close>
                    </div>
                    <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                        Change the LaTeX source. No enclosing dollar signs are needed.
                    </Dialog.Description>
                    <label htmlFor={id} className="mb-2 mt-5 text-sm font-medium">LaTeX source</label>
                    <textarea
                        ref={input}
                        id={id}
                        value={source}
                        rows={5}
                        spellCheck={false}
                        aria-invalid={!!preview.error}
                        aria-describedby={preview.error ? `${id}-error` : undefined}
                        onChange={(event) => setSource(event.target.value)}
                        className="min-h-28 w-full resize-y rounded-md border border-input bg-background p-3 font-mono text-sm leading-relaxed text-foreground caret-current outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
                    />
                    {preview.error && <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-red-700 dark:text-red-300">{preview.error}</p>}
                    <p className="mb-2 mt-4 text-sm font-medium">Preview</p>
                    <div className="math-dialog-preview min-h-20 overflow-x-auto rounded-md border border-border bg-background p-4 text-center">
                        {preview.html ? <div dangerouslySetInnerHTML={{ __html: preview.html }} /> :
                            <p className="text-sm text-muted-foreground">{preview.error ? "Correct the source to see your formula." : "Enter LaTeX to see your formula."}</p>}
                    </div>
                    <div className="mt-5 flex justify-end gap-2">
                        <Button type="button" variant="outline" size="lg" onClick={onClose}>Cancel</Button>
                        <Button type="button" size="lg" disabled={!canSave} onClick={save}>Save formula</Button>
                    </div>
                </Dialog.Content>
                </EditorialThemeScope>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
