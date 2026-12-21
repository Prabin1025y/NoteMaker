"use client";

import { useEffect, useRef, useState } from "react";
import { Loader, Sparkles, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { toast } from "sonner";
import { useNoteStore } from "@/Context/DataStore";
import { Button } from "@/components/ui/button";
import { EditorialThemeScope } from "@/components/editorial/EditorialWorld";
import {
    generateAiNote,
    NOTE_AI_COMMAND_LIMIT,
    NOTE_AI_INSTRUCTION_LIMIT,
    regenerateAiBlock,
} from "@/lib/generate-note";

const fieldClassName =
    "w-full resize-none rounded-lg border border-muted bg-background/80 px-3 py-3 text-[13px] text-ink outline-none transition-colors placeholder:text-muted-foreground focus:border-[color:var(--ds-focus-ring)] focus:ring-2 focus:ring-[color:var(--ds-focus-ring)]";

export default function AiBlockGenerator({ noteId }: { noteId: string }) {
    const {
        aiDialog,
        currentNote,
        isReadOnly,
        isGenerating,
        setAiDialog,
        setIsGenerating,
    } = useNoteStore();
    const [prompt, setPrompt] = useState("");
    const [rewriteTopic, setRewriteTopic] = useState<string | null>(null);
    const [instruction, setInstruction] = useState("");
    const requestRef = useRef<AbortController | null>(null);

    useEffect(() => {
        const abort = () => requestRef.current?.abort();
        window.addEventListener("pagehide", abort);
        return () => {
            window.removeEventListener("pagehide", abort);
            abort();
            requestRef.current = null;
            useNoteStore.setState({ aiDialog: null, isGenerating: false });
        };
    }, []);

    if (!aiDialog || isReadOnly || currentNote?.id !== noteId) return null;

    const isRewrite = aiDialog.type === "regenerate-block";
    const command = isRewrite
        ? rewriteTopic ?? currentNote.title.trim().slice(0, NOTE_AI_COMMAND_LIMIT)
        : prompt;

    const closeDialog = () => {
        setAiDialog(null);
        setPrompt("");
        setRewriteTopic(null);
        setInstruction("");
    };

    const startGeneration = async () => {
        const state = useNoteStore.getState();
        const topic = command.trim();
        if (
            requestRef.current ||
            state.isReadOnly ||
            state.currentNote?.id !== noteId ||
            !topic
        ) {
            return;
        }

        const controller = new AbortController();
        requestRef.current = controller;
        setIsGenerating(true);

        try {
            if (aiDialog.type === "regenerate-block") {
                const { target, content } = await regenerateAiBlock(
                    topic,
                    state.blocks,
                    aiDialog.publicId,
                    instruction.trim() || undefined,
                    controller.signal,
                );
                controller.signal.throwIfAborted();
                if (!useNoteStore.getState().replaceBlockContent(target, content)) {
                    toast.info("The selected block changed or is open for editing.", {
                        toasterId: "normal",
                    });
                }
            } else {
                await generateAiNote(
                    topic,
                    (editorData) => {
                        const editor = useNoteStore.getState();
                        if (editor.currentNote?.id !== noteId || editor.isReadOnly) {
                            controller.abort();
                            return;
                        }
                        editor.addSaveBlock(editorData);
                    },
                    controller.signal,
                );
                controller.signal.throwIfAborted();
                setPrompt("");
            }
        } catch (error) {
            if (!controller.signal.aborted) {
                toast.error(
                    error instanceof Error ? error.message : "Note AI generation failed.",
                    { toasterId: "normal" },
                );
            }
        } finally {
            if (requestRef.current === controller) {
                requestRef.current = null;
                setRewriteTopic(null);
                setInstruction("");
                useNoteStore.setState({ aiDialog: null, isGenerating: false });
            }
        }
    };

    if (isGenerating) {
        return (
            <div className="note-editor-canvas flex shrink-0 items-center justify-center gap-4 border-t border-muted bg-card px-4 py-2">
                <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader size={16} className="animate-spin" aria-hidden="true" />
                    {isRewrite ? "Rewriting block…" : "Generating note…"}
                </p>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => requestRef.current?.abort()}
                >
                    Cancel
                </Button>
            </div>
        );
    }

    return (
        <Dialog.Root
            open
            onOpenChange={(open) => {
                if (!open) closeDialog();
            }}
        >
            <Dialog.Portal>
                <EditorialThemeScope>
                    <Dialog.Overlay className="fixed inset-0 z-60 bg-black/30 backdrop-blur-[2px]" />
                <Dialog.Content
                    aria-describedby={undefined}
                    className="note-editor-canvas fixed left-1/2 top-1/2 z-60 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-lg border border-muted bg-card shadow-lg animate-in fade-in zoom-in-95 duration-200"
                >
                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            void startGeneration();
                        }}
                        onKeyDown={(event) => {
                            if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                                event.preventDefault();
                                event.currentTarget.requestSubmit();
                            }
                        }}
                    >
                        <div className="flex items-center justify-between border-b border-muted px-5 py-4">
                            <Dialog.Title className="text-[15px] font-semibold tracking-tight text-ink">
                                {isRewrite ? "Rewrite block with AI" : "Generate a note with AI"}
                            </Dialog.Title>
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-background/80 hover:text-ink"
                                    aria-label="Close"
                                >
                                    <X size={16} />
                                </button>
                            </Dialog.Close>
                        </div>

                        <div className="space-y-4 px-5 py-4">
                            <div>
                                <label htmlFor="note-ai-command" className="mb-2 block text-sm font-medium text-body">
                                    {isRewrite ? "Note topic" : "Describe your note"}
                                </label>
                                <textarea
                                    id="note-ai-command"
                                    value={command}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        if (isRewrite) setRewriteTopic(value);
                                        else setPrompt(value);
                                    }}
                                    maxLength={NOTE_AI_COMMAND_LIMIT}
                                    placeholder="Binary search with a Python example"
                                    rows={isRewrite ? 2 : 5}
                                    autoFocus={!isRewrite}
                                    className={fieldClassName}
                                />
                            </div>
                            {isRewrite && (
                                <div>
                                    <label htmlFor="note-ai-instruction" className="mb-2 block text-sm font-medium text-body">
                                        Rewrite instruction (optional)
                                    </label>
                                    <textarea
                                        id="note-ai-instruction"
                                        value={instruction}
                                        onChange={(event) => setInstruction(event.target.value)}
                                        maxLength={NOTE_AI_INSTRUCTION_LIMIT}
                                        placeholder="Add a worked example"
                                        rows={3}
                                        autoFocus
                                        className={fieldClassName}
                                    />
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-end gap-2 border-t border-muted px-5 py-4">
                            <Dialog.Close asChild>
                                <Button type="button" variant="ghost" size="sm">
                                    Cancel
                                </Button>
                            </Dialog.Close>
                            <Button type="submit" size="sm" disabled={!command.trim()}>
                                <Sparkles size={14} aria-hidden="true" />
                                {isRewrite ? "Rewrite block" : "Generate note"}
                            </Button>
                        </div>
                    </form>
                </Dialog.Content>
                </EditorialThemeScope>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
