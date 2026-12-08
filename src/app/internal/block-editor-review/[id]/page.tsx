"use client";

// Temporary review fixture. Only mock-note state is used; syncing never reaches an API.
import { useEffect, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { Editor, generateHTML, generateJSON, getSchema } from "@tiptap/core";
import NotePage from "@/app/(protected)/note/[id]/page";
import { useNoteStore } from "@/Context/DataStore";
import { queryClient } from "@/lib/query-client";
import { notesKeys } from "@/hooks/custom/useNotes";
import { blocksKeys } from "@/hooks/custom/useBlocks";
import { createEditorExtensions } from "@/lib/editor-extensions";
import { findMathExpressions, normalizeMathContent, stripMathDelimiters } from "@/lib/math-content";
import { getTableStyle, makeInitialState, toTableDocument } from "@/lib/table-content";
import { markdownToTiptap } from "@/lib/utils";
import { generateAiNote } from "@/lib/generate-note";
import { JSONContentSchema, TableStateSchema } from "@/validation/editorData";
import { copyBlockToClipboard } from "@/utils/blockClipboard";
import type { BlockType } from "@/types/dataSotoreTypes";
import type { NoteType } from "@/types/custom/notes";

const reviewApi = {
    Editor, generateHTML, generateJSON, getSchema, createEditorExtensions,
    findMathExpressions, normalizeMathContent, stripMathDelimiters, getTableStyle,
    makeInitialState, toTableDocument, markdownToTiptap, generateAiNote,
    JSONContentSchema, TableStateSchema, copyBlockToClipboard,
};

declare global {
    interface Window {
        __blockEditorReview: typeof useNoteStore;
        __editorContentReview: typeof reviewApi;
    }
}

const date = new Date("2026-11-16T12:00:00.000Z");
const note: NoteType = {
    id: "editor-review", folderId: "review-folder", title: "Mechanics · review note",
    description: "Mock note for local editor QA", authorId: "review-user", authorName: "Review",
    blocksCount: 8, createdAt: date, updatedAt: date, isPublic: false, isFavorite: false, isPinned: false,
};
const text = (value: string) => JSON.stringify({
    type: "doc", content: [{ type: "paragraph", attrs: { textAlign: null }, content: [{ type: "text", text: value }] }],
});
const block = (id: string, type: BlockType["type"], content: string, order: number, options: Partial<BlockType> = {}): BlockType => ({
    id: `review-${id}`, publicId: `review-${id}`, noteId: note.id, type, content, order,
    title: "", language: null, designId: 0, colorOptionId: 2, createdAt: date, updatedAt: date, ...options,
});
const image = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="180"><rect width="420" height="180" rx="4" fill="#d9ebe3"/><path d="M45 140L120 50L190 140L275 60L365 140" stroke="#35634d" stroke-width="4" fill="none"/></svg>');
const initialBlocks: BlockType[] = [
    block("heading", "heading", JSON.stringify({ type: "doc", content: [{ type: "heading", attrs: { level: 2, textAlign: "center" }, content: [{ type: "text", text: "Motion and energy" }] }] }), 1),
    block("plain", "block", text("Velocity is the rate of change of displacement. Record the known values before choosing the equation of motion."), 2),
    block("designed", "block", text("An object maintains its state of motion unless a net external force acts on it. The direction of the force determines the acceleration."), 3, { title: "Newton’s first law", designId: 1, colorOptionId: 3 }),
    block("table", "table", JSON.stringify({
        cols: ["quantity", "symbol", "unit"], rows: ["row-a", "row-b"],
        headers: { quantity: "Quantity", symbol: "Symbol", unit: "SI unit" },
        data: { "row-a_quantity": "Velocity", "row-a_symbol": "$v$", "row-a_unit": "m/s", "row-b_quantity": "Acceleration", "row-b_symbol": "$a$", "row-b_unit": "m/s²" },
    }), 4, { title: "Useful quantities" }),
    block("formula", "formula", "$$E = mc^2$$", 5, { title: "Mass–energy equivalence", designId: 1, colorOptionId: 2 }),
    block("image", "image", image, 6, { title: "Motion sketch" }),
    block("canvas", "canvas", JSON.stringify({ data: { document: { store: {} } }, config: { theme: "light", grid: "dots" } }), 7, { title: "Freehand working" }),
    block("code", "code", "const energy = mass * speedOfLight ** 2;", 8, { title: "Energy calculation", language: "javascript" }),
];

export default function ReviewPage() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        const originalSync = useNoteStore.getState().syncToDB;
        const defaults = queryClient.getDefaultOptions();
        queryClient.setDefaultOptions({ queries: { enabled: false, staleTime: Infinity, retry: false } });
        let blocks = structuredClone(initialBlocks);
        const saved = localStorage.getItem("editor-review-saved-blocks");
        if (saved) blocks = JSON.parse(saved) as BlockType[];
        queryClient.setQueryData(notesKeys.allList(), [note]);
        queryClient.setQueryData(notesKeys.noteById(note.id), { note, isOwner: true });
        queryClient.setQueryData(notesKeys.notesInFolderOfNote(note.id), [note]);
        queryClient.setQueryData(blocksKeys.listByNoteId(note.id), blocks);
        useNoteStore.setState({
            currentNote: note, title: note.title, blocks, syncedBlocks: blocks,
            historyPast: [], historyFuture: [], blocksToBeSynced: [], copiedContent: null,
            isReadOnly: false, isEditorOpen: false, isPreviewMode: false, isAiOpen: false,
            isGenerating: false, isSyncing: false, doSaveImmediately: false, searchQuery: "",
            syncToDB: async () => {
                const state = useNoteStore.getState();
                localStorage.setItem("editor-review-saved-blocks", JSON.stringify(state.blocks));
                useNoteStore.setState({ syncedBlocks: structuredClone(state.blocks), blocksToBeSynced: [] });
            },
        });
        window.__blockEditorReview = useNoteStore;
        window.__editorContentReview = reviewApi;
        setReady(true);
        return () => {
            useNoteStore.setState({ syncToDB: originalSync, isEditorOpen: false, blocksToBeSynced: [], doSaveImmediately: false });
            queryClient.setDefaultOptions(defaults);
        };
    }, []);
    return <QueryClientProvider client={queryClient}>{ready ? <NotePage /> : null}</QueryClientProvider>;
}
