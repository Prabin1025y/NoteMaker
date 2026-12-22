"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, Folder, Pin, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useDeleteNote, useUpdateNote } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import type { NoteType } from "@/types/custom/notes";
import type { NoteLayout } from "@/types/misc";
import { ConfirmDialog } from "./ConfirmDialog";
import { formatUpdated, getFolderPath } from "./utils";

const iconButtonClassName =
    "inline-flex size-[33px] shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform,scale] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

interface NoteCardProps {
    note: NoteType;
    layout: NoteLayout;
}

export function NoteCard({ note, layout }: NoteCardProps) {
    const { data: folders = [] } = useGetAllFolders();
    const updateNote = useUpdateNote();
    const deleteNote = useDeleteNote();
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [busyAction, setBusyAction] = useState<"favorite" | "pin" | null>(null);

    const folderName = getFolderPath(folders, note.folderId) || "Unfiled";
    const updatedLabel = formatUpdated(note.updatedAt);

    const handleFavorite = async () => {
        if (busyAction) return;
        const wasFavorite = note.isFavorite;
        setBusyAction("favorite");
        try {
            await updateNote.mutateAsync({
                id: note.id,
                patch: { isFavorite: !wasFavorite },
            });
            toast.success(
                wasFavorite ? "Removed from favourites" : "Added to favourites",
            );
        } catch {
            return;
        } finally {
            setBusyAction(null);
        }
    };

    const handlePin = async () => {
        if (busyAction) return;
        const wasPinned = note.isPinned;
        setBusyAction("pin");
        try {
            await updateNote.mutateAsync({
                id: note.id,
                patch: { isPinned: !wasPinned },
            });
            toast.success(
                wasPinned ? "Note unpinned" : "Note pinned to your home desk",
            );
        } catch {
            return;
        } finally {
            setBusyAction(null);
        }
    };

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await deleteNote.mutateAsync(note.id);
            setConfirmOpen(false);
            toast.success("Note deleted", {
                description: `"${note.title || "Untitled"}" was removed.`,
            });
        } catch {
            return;
        } finally {
            setDeleting(false);
        }
    };

    return (
        <article
            className={cn(
                "relative flex rounded-[17px] border border-ed-line bg-ed-surface-2 [transition:transform_200ms_cubic-bezier(0.2,0.8,0.2,1),translate_200ms_cubic-bezier(0.2,0.8,0.2,1),border-color_180ms_ease,background-color_180ms_ease] hover:border-ed-line-strong hover:bg-[color-mix(in_srgb,var(--surface-2)_84%,var(--surface))] focus-within:border-ed-line-strong focus-within:bg-[color-mix(in_srgb,var(--surface-2)_84%,var(--surface))]",
                layout === "list"
                    ? "min-h-0 hover:-translate-y-px focus-within:-translate-y-px"
                    : "min-h-[224px] hover:-translate-y-[3px] focus-within:-translate-y-[3px]",
            )}
        >
            <Link
                href={`/note/${note.id}`}
                className={cn(
                    "min-w-0 flex-1 rounded-[17px] focus-visible:outline-offset-[-4px]!",
                    layout === "list"
                        ? "grid grid-cols-[minmax(190px,0.82fr)_minmax(0,1.4fr)] items-center gap-x-6 gap-y-[3px] pb-[13px] pl-[17px] pr-[118px] pt-[13px] [grid-template-areas:'top_desc'_'title_desc'_'meta_desc'] max-[780px]:flex max-[780px]:flex-col max-[780px]:items-stretch max-[780px]:gap-0 max-[780px]:pb-[15px] max-[780px]:pl-[18px] max-[780px]:pr-[18px] max-[780px]:pt-[17px]"
                        : "flex flex-col px-[18px] pb-[15px] pt-[17px]",
                )}
            >
                <div
                    className={cn(
                        "flex items-center",
                        layout === "list"
                            ? "[grid-area:top] min-h-0 self-end p-0 max-[780px]:self-stretch max-[780px]:pr-[103px]"
                            : "min-h-[30px] pr-[103px]",
                    )}
                >
                    <span className="inline-flex min-h-[27px] max-w-full items-center gap-[6px] overflow-hidden rounded-[3px_10px_3px_3px] bg-[color-mix(in_srgb,var(--surface-3)_42%,transparent)] pb-1 pl-3 pr-[10px] pt-1 text-[0.57rem] font-extrabold uppercase tracking-[0.075em] whitespace-nowrap text-ellipsis text-ed-muted">
                        <Folder size={13} aria-hidden="true" className="shrink-0 opacity-[0.82]" />
                        <span className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">{folderName}</span>
                    </span>
                </div>
                <h3
                    className={cn(
                        "overflow-hidden font-editorial text-[1.48rem] font-normal leading-[1.08] tracking-[-0.012em]",
                        layout === "list"
                            ? "[grid-area:title] mt-[3px] mb-0 line-clamp-1 self-start max-[780px]:mt-[13px] max-[780px]:mb-2 max-[780px]:line-clamp-2"
                            : "mt-[13px] mb-2 line-clamp-2",
                    )}
                >
                    {note.title || "Untitled"}
                </h3>
                <p
                    className={cn(
                        "text-[0.77rem] leading-[1.6] text-ed-muted",
                        layout === "list"
                            ? "[grid-area:desc] m-0 line-clamp-2 max-[780px]:mb-[17px] max-[780px]:line-clamp-3"
                            : "mt-0 mb-[17px] line-clamp-3",
                    )}
                >
                    {note.description || "A quiet page, ready for the next idea."}
                </p>
                <div
                    className={cn(
                        "flex items-center gap-[7px] text-[0.61rem] font-[650] text-ed-muted",
                        layout === "list"
                            ? "[grid-area:meta] mt-1 self-start border-0 p-0 max-[780px]:mt-auto max-[780px]:border-t max-[780px]:border-ed-line max-[780px]:pt-3"
                            : "mt-auto border-t border-ed-line pt-3",
                    )}
                >
                    <span className="inline-flex items-center gap-[5px] whitespace-nowrap">
                        <FileText size={14} /> {note.blocksCount ?? 0} block
                        {(note.blocksCount ?? 0) === 1 ? "" : "s"}
                    </span>
                    <span className="size-[3px] rounded-full bg-ed-line-strong" aria-hidden="true" />
                    <span className="inline-flex items-center gap-[5px] whitespace-nowrap">Updated {updatedLabel.toLowerCase()}</span>
                </div>
            </Link>

            <div
                className={cn(
                    "absolute flex gap-0",
                    layout === "list"
                        ? "right-3 top-1/2 -translate-y-1/2 max-[780px]:top-[10px] max-[780px]:translate-y-0"
                        : "right-[10px] top-[10px]",
                )}
            >
                <button
                    type="button"
                    className={cn(
                        iconButtonClassName,
                        note.isFavorite && "text-ed-mustard enabled:hover:bg-[color-mix(in_srgb,var(--mustard)_18%,transparent)] enabled:hover:text-ed-mustard [&_svg]:[animation:pop_280ms_cubic-bezier(0.2,0.8,0.2,1)]",
                    )}
                    aria-label={
                        note.isFavorite
                            ? `Remove ${note.title} from favourites`
                            : `Add ${note.title} to favourites`
                    }
                    aria-pressed={note.isFavorite}
                    title={note.isFavorite ? "Remove from favourites" : "Add to favourites"}
                    disabled={busyAction !== null || updateNote.isPending}
                    onClick={handleFavorite}
                >
                    <Star size={17} fill={note.isFavorite ? "currentColor" : "none"} />
                </button>
                <button
                    type="button"
                    className={cn(
                        iconButtonClassName,
                        note.isPinned && "text-ed-primary enabled:hover:bg-[color-mix(in_srgb,var(--primary)_14%,transparent)] enabled:hover:text-ed-primary [&_svg]:[animation:pop_280ms_cubic-bezier(0.2,0.8,0.2,1)]",
                    )}
                    aria-label={note.isPinned ? `Unpin ${note.title}` : `Pin ${note.title}`}
                    aria-pressed={note.isPinned}
                    title={note.isPinned ? "Unpin note" : "Pin note"}
                    disabled={busyAction !== null || updateNote.isPending}
                    onClick={handlePin}
                >
                    <Pin size={17} fill={note.isPinned ? "currentColor" : "none"} />
                </button>
                <button
                    type="button"
                    className={cn(
                        iconButtonClassName,
                        "text-ed-muted enabled:hover:bg-ed-danger-soft enabled:hover:text-ed-danger",
                    )}
                    aria-label={`Delete ${note.title}`}
                    title="Delete note"
                    onClick={() => setConfirmOpen(true)}
                >
                    <Trash2 size={17} />
                </button>
            </div>

            <ConfirmDialog
                open={confirmOpen}
                onOpenChange={setConfirmOpen}
                title="Let this note go?"
                description={`"${note.title || "Untitled"}" will be removed from your notes. This action cannot be undone.`}
                confirmLabel="Delete note"
                loading={deleting}
                onConfirm={handleDelete}
            />
        </article>
    );
}
