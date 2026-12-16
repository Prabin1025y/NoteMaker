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
import { formatUpdated, getFolderName } from "./utils";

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

    const folderName = getFolderName(folders, note.folderId);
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
        <article className={cn("note-card", `note-card--${layout}`)}>
            <Link href={`/note/${note.id}`} className="note-card-main">
                <div className="note-card-top">
                    <span className="note-card-folder">
                        <Folder size={13} aria-hidden="true" />
                        <span>{folderName}</span>
                    </span>
                </div>
                <h3>{note.title || "Untitled"}</h3>
                <p>{note.description || "A quiet page, ready for the next idea."}</p>
                <div className="note-card-meta">
                    <span>
                        <FileText size={14} /> {note.blocksCount ?? 0} block
                        {(note.blocksCount ?? 0) === 1 ? "" : "s"}
                    </span>
                    <span className="note-card-meta-dot" aria-hidden="true" />
                    <span>Updated {updatedLabel.toLowerCase()}</span>
                </div>
            </Link>

            <div className="note-card-actions">
                <button
                    type="button"
                    className={cn(
                        "icon-btn note-action",
                        note.isFavorite && "is-active note-action--favorite",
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
                        "icon-btn note-action",
                        note.isPinned && "is-active note-action--pin",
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
                    className="icon-btn note-action note-action--delete"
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
