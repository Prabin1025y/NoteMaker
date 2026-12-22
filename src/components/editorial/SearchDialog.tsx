"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import {
    ArrowRight,
    CornerDownLeft,
    FileText,
    Folder,
    Pin,
    Search,
    Star,
    X,
} from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import type { NoteType } from "@/types/custom/notes";
import { sortNotes } from "@/utils/UtilFunctions";
import { EditorialWorld } from "./EditorialWorld";
import { filterNotes, formatUpdated, getFolderPath } from "./utils";

const RECENT_RESULT_LIMIT = 8;

const dialogOverlayClass =
    "fixed inset-0 z-[120] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]";

const dialogContentClass =
    "fixed left-1/2 top-1/2 z-[121] flex max-h-[min(680px,calc(100dvh-32px))] w-[min(640px,calc(100vw-28px))] flex-col overflow-hidden rounded-[22px] border border-ed-line bg-ed-surface-2 text-ed-ink shadow-[0_32px_80px_-28px_color-mix(in_srgb,#17120c_48%,transparent)] [transform:translate(-50%,-50%)] animate-[dialog-in_220ms_cubic-bezier(0.2,0.8,0.2,1)]";

const iconButtonClass =
    "inline-flex size-9 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] hover:bg-ed-surface-3 hover:text-ed-ink active:scale-[0.94]";

const keycapClass =
    "inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-[6px] border border-ed-line bg-ed-surface-2 px-[6px] font-sans text-[0.62rem] font-extrabold text-ed-ink-soft";

export function SearchDialog() {
    const router = useRouter();
    const open = useDashboardStore((state) => state.isSearchOpen);
    const setOpen = useDashboardStore((state) => state.setIsSearchOpen);
    const { data: notes = [], isLoading: notesLoading } = useGetAllNotes();
    const { data: folders = [] } = useGetAllFolders();
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const resultRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const normalizedQuery = query.trim();
    const sortedNotes = useMemo(() => sortNotes(notes, "updated"), [notes]);
    const matchingNotes = useMemo(
        () => filterNotes(sortedNotes, normalizedQuery),
        [normalizedQuery, sortedNotes],
    );
    const results = normalizedQuery
        ? matchingNotes
        : sortedNotes.slice(0, RECENT_RESULT_LIMIT);
    const safeActiveIndex =
        results.length === 0
            ? 0
            : Math.min(Math.max(activeIndex, 0), results.length - 1);
    const activeNote = results[safeActiveIndex];
    const activeResultId = activeNote
        ? `search-result-${activeNote.id}`
        : undefined;

    useEffect(() => {
        if (!open) return;
        resultRefs.current[safeActiveIndex]?.scrollIntoView({ block: "nearest" });
    }, [open, results.length, safeActiveIndex]);

    const openNote = (note: NoteType) => {
        setOpen(false);
        router.push(`/note/${note.id}`);
    };

    const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (results.length > 0) {
                setActiveIndex((safeActiveIndex + 1) % results.length);
            }
            return;
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            if (results.length > 0) {
                setActiveIndex(
                    (safeActiveIndex - 1 + results.length) % results.length,
                );
            }
            return;
        }

        if (event.key === "Enter") {
            event.preventDefault();
            if (activeNote) openNote(activeNote);
        }
    };

    return (
        <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Portal>
                <EditorialWorld className="bg-transparent">
                    <Dialog.Overlay className={dialogOverlayClass} />
                    <Dialog.Content
                        className={dialogContentClass}
                        onOpenAutoFocus={() => {
                            setQuery("");
                            setActiveIndex(0);
                        }}
                    >
                        <Dialog.Title className="sr-only">
                            Search notes
                        </Dialog.Title>
                        <Dialog.Description className="sr-only">
                            Search your notes by title or description and open a
                            result with Enter.
                        </Dialog.Description>

                        <div className="flex shrink-0 items-center gap-[11px] border-b border-ed-line px-[18px] py-[15px] max-[520px]:px-[14px]">
                            <Search
                                size={19}
                                aria-hidden="true"
                                className="shrink-0 text-ed-muted"
                            />
                            <input
                                autoFocus
                                autoComplete="off"
                                spellCheck={false}
                                role="combobox"
                                aria-label="Search notes by title or description"
                                aria-expanded={results.length > 0}
                                aria-controls={
                                    results.length > 0
                                        ? "note-search-results"
                                        : undefined
                                }
                                aria-activedescendant={activeResultId}
                                aria-autocomplete="list"
                                className="min-w-0 flex-1 border-0 bg-transparent py-1 text-[0.98rem] font-[650] text-ed-ink outline-none placeholder:text-ed-muted placeholder:opacity-[0.86]"
                                placeholder="Search notes by title or description..."
                                value={query}
                                onChange={(event) => {
                                    setQuery(event.target.value);
                                    setActiveIndex(0);
                                }}
                                onKeyDown={handleInputKeyDown}
                            />
                            {query && (
                                <button
                                    type="button"
                                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-0 bg-ed-surface-3 text-ed-ink-soft transition-colors hover:bg-ed-line hover:text-ed-ink"
                                    aria-label="Clear search"
                                    onClick={() => {
                                        setQuery("");
                                        setActiveIndex(0);
                                    }}
                                >
                                    <X size={13} />
                                </button>
                            )}
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    className={iconButtonClass}
                                    aria-label="Close search"
                                >
                                    <X size={18} />
                                </button>
                            </Dialog.Close>
                        </div>

                        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
                            {notesLoading ? (
                                <div className="flex items-center gap-[10px] px-4 py-10 text-[0.79rem] font-[650] text-ed-muted">
                                    <span
                                        className="inline-block size-4 shrink-0 animate-[spin_700ms_linear_infinite] rounded-full border-2 border-current border-r-transparent"
                                        aria-hidden="true"
                                    />
                                    Looking through your notes...
                                </div>
                            ) : results.length === 0 ? (
                                <div className="px-6 py-12 text-center">
                                    <span className="mx-auto mb-[15px] inline-flex size-12 items-center justify-center rounded-[14px] bg-ed-surface-3 text-ed-muted">
                                        <Search size={20} />
                                    </span>
                                    <p className="m-0 font-editorial text-[1.5rem] font-normal leading-[1.1]">
                                        {normalizedQuery
                                            ? `No notes match "${normalizedQuery}"`
                                            : notes.length === 0
                                              ? "No notes yet"
                                              : "Nothing recent"}
                                    </p>
                                    <p className="mx-auto mb-0 mt-[8px] max-w-[40ch] text-[0.78rem] leading-[1.55] text-ed-muted">
                                        {normalizedQuery
                                            ? "Try a shorter phrase or a different keyword."
                                            : notes.length === 0
                                              ? "Create a note first, then find it here."
                                              : "Start typing to search every note on your desk."}
                                    </p>
                                </div>
                            ) : (
                                <>
                                    <div className="flex items-center justify-between px-[12px] pb-[7px] pt-[6px]">
                                        <span className="text-[0.64rem] font-extrabold uppercase tracking-[0.08em] text-ed-muted">
                                            {normalizedQuery
                                                ? "Matching notes"
                                                : "Recent notes"}
                                        </span>
                                        <span className="text-[0.63rem] font-[700] text-ed-muted">
                                            {normalizedQuery
                                                ? `${results.length} found`
                                                : `Latest ${results.length}`}
                                        </span>
                                    </div>
                                    <div
                                        id="note-search-results"
                                        role="listbox"
                                        aria-label="Search results"
                                        className="grid gap-[3px]"
                                    >
                                        {results.map((note, index) => {
                                            const isActive = index === safeActiveIndex;
                                            const folderPath =
                                                getFolderPath(folders, note.folderId) ||
                                                "Unfiled";

                                            return (
                                                <button
                                                    key={note.id}
                                                    ref={(node) => {
                                                        resultRefs.current[index] = node;
                                                    }}
                                                    id={`search-result-${note.id}`}
                                                    type="button"
                                                    role="option"
                                                    tabIndex={-1}
                                                    aria-selected={isActive}
                                                    className={cn(
                                                        "flex w-full items-center gap-[13px] rounded-[14px] border px-[11px] py-[10px] text-left transition-[background-color,border-color] duration-100 ease-[ease]",
                                                        isActive
                                                            ? "border-ed-line bg-ed-surface-3"
                                                            : "border-transparent hover:bg-ed-surface-3/70",
                                                    )}
                                                    onMouseEnter={() =>
                                                        setActiveIndex(index)
                                                    }
                                                    onClick={() => openNote(note)}
                                                >
                                                    <span
                                                        className={cn(
                                                            "inline-flex size-10 shrink-0 items-center justify-center rounded-[11px] border transition-colors",
                                                            isActive
                                                                ? "border-ed-line-strong bg-ed-surface text-ed-primary"
                                                                : "border-ed-line bg-ed-surface text-ed-muted",
                                                        )}
                                                        aria-hidden="true"
                                                    >
                                                        <FileText size={17} />
                                                    </span>
                                                    <span className="min-w-0 flex-1">
                                                        <span className="flex items-center gap-[7px]">
                                                            <strong className="truncate font-editorial text-[1.06rem] font-normal leading-[1.15] text-ed-ink">
                                                                {note.title ||
                                                                    "Untitled"}
                                                            </strong>
                                                            {note.isPinned && (
                                                                <Pin
                                                                    size={12}
                                                                    fill="currentColor"
                                                                    aria-label="Pinned"
                                                                    className="shrink-0 text-ed-primary"
                                                                />
                                                            )}
                                                            {note.isFavorite && (
                                                                <Star
                                                                    size={12}
                                                                    fill="currentColor"
                                                                    aria-label="Favourite"
                                                                    className="shrink-0 text-ed-mustard"
                                                                />
                                                            )}
                                                        </span>
                                                        <span className="mt-[3px] block truncate text-[0.72rem] leading-[1.45] text-ed-muted">
                                                            {note.description?.trim() ||
                                                                "No description yet."}
                                                        </span>
                                                        <span className="mt-[5px] flex min-w-0 items-center gap-[9px] text-[0.63rem] font-[700] text-ed-muted">
                                                            <span className="inline-flex min-w-0 items-center gap-[5px]">
                                                                <Folder
                                                                    size={11}
                                                                    aria-hidden="true"
                                                                    className="shrink-0"
                                                                />
                                                                <span className="truncate">
                                                                    {folderPath}
                                                                </span>
                                                            </span>
                                                            <i
                                                                className="size-[3px] shrink-0 rounded-full bg-ed-line-strong"
                                                                aria-hidden="true"
                                                            />
                                                            <span className="shrink-0">
                                                                {formatUpdated(
                                                                    note.updatedAt,
                                                                )}
                                                            </span>
                                                        </span>
                                                    </span>
                                                    <ArrowRight
                                                        size={15}
                                                        aria-hidden="true"
                                                        className={cn(
                                                            "shrink-0 text-ed-muted transition-[opacity,transform] duration-150 ease-[ease]",
                                                            isActive
                                                                ? "translate-x-0 opacity-100"
                                                                : "-translate-x-1 opacity-0",
                                                        )}
                                                    />
                                                </button>
                                            );
                                        })}
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-4 border-t border-ed-line bg-ed-surface px-[18px] py-[10px] text-[0.63rem] font-[700] text-ed-muted max-[520px]:hidden">
                            <span className="inline-flex items-center gap-[6px]">
                                <kbd className={keycapClass}>&uarr;</kbd>
                                <kbd className={keycapClass}>&darr;</kbd>
                                Navigate
                            </span>
                            <span className="inline-flex items-center gap-[6px]">
                                <kbd className={keycapClass}>
                                    <CornerDownLeft size={11} />
                                </kbd>
                                Open note
                            </span>
                            <span className="inline-flex items-center gap-[6px]">
                                <kbd className={keycapClass}>Esc</kbd>
                                Close
                            </span>
                        </div>
                    </Dialog.Content>
                </EditorialWorld>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
