"use client";

import { useId, useRef, useState } from "react";
import FormulaViewer from "../FormulaViewer";
import MathEditorDialog from "../tiptap/MathEditorDialog";

interface FormulaSectionProps {
    content: string;
    onChangeHandler: (content: string) => void;
    inline?: boolean;
}

const FormulaSection = ({ content, onChangeHandler, inline = false }: FormulaSectionProps) => {
    const id = useId();
    const input = useRef<HTMLTextAreaElement>(null);
    const [editing, setEditing] = useState(false);
    return (
        <div className="flex-1 w-full flex flex-col gap-5">
            <div className="flex-1 flex flex-col">
                <label htmlFor={id} className="mb-3 block text-[13px] font-semibold text-body">
                    Formula
                </label>
                <textarea
                    ref={input}
                    id={id}
                    value={content}
                    spellCheck={false}
                    rows={inline ? 3 : undefined}
                    onChange={(e) => onChangeHandler(e.target.value)}
                    className={`flex-1 size-full rounded-md border border-input ${inline ? "bg-transparent" : "bg-background/50"} p-4 font-mono text-[13px] text-ink caret-current outline-none transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-[color:var(--ds-focus-ring)] focus-visible:ring-2 focus-visible:ring-[color:var(--ds-focus-ring)]`}
                />
            </div>
            <div className="flex-1 flex flex-col">
                <p className="mb-3 block text-[13px] font-semibold text-body">
                    Preview
                </p>
                <button type="button" aria-label="Edit LaTeX formula" onClick={() => setEditing(true)} className={`flex-1 min-w-0 overflow-x-auto rounded-md border border-muted ${inline ? "bg-transparent" : "bg-background/70"} p-4 text-inherit outline-none hover:border-ring focus-visible:ring-2 focus-visible:ring-ring`}>
                    <FormulaViewer className="grid min-h-10 place-items-center" latex={content} />
                </button>
            </div>
            {editing && <MathEditorDialog
                latex={content}
                onClose={() => setEditing(false)}
                onRestoreFocus={() => input.current?.focus()}
                onSave={(latex) => { onChangeHandler(latex); setEditing(false); }}
            />}
        </div>
    );
};

export default FormulaSection;
