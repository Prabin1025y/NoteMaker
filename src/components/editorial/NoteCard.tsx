
"use client";

import { useState } from "react";
import Link from "next/link";
import { Pin, Star, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useDeleteNote, useUpdateNote } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import { resolveFolderColor } from "@/utils/folderColors";
import type { NoteType } from "@/types/custom/notes";
import type { NoteLayout } from "@/types/misc";
import { ConfirmDialog } from "./ConfirmDialog";
import { formatUpdated, getFolderPath } from "./utils";

const iconButtonClassName =
    "inline-flex size-[33px] shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,opacity,transform,scale] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

// Inactive actions stay hidden until the card is hovered or focused (mouse devices only)
const revealClassName =
    "[@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100";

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
    const folder = folders.find((f) => f.id === note.folderId);
    const folderColor = folder ? resolveFolderColor(folder.color).dot : "#8b93a7";
    const blocks = note.blocksCount ?? 0;
    const blocksLabel = `${blocks} block${blocks === 1 ? "" : "s"}`;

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

    const title = note.title || "Untitled";
    const description = note.description || "A quiet page, ready for the next idea.";

    // Subject name with a highlighter background in the folder colour
    const subject = (className?: string) => (
        <span
            className={cn(
                "max-w-40 truncate rounded-sm px-1.5 py-0.5 text-[11px] font-semibold text-ed-ink",
                className,
            )}
            style={{ backgroundColor: `color-mix(in srgb, ${folderColor} 32%, transparent)` }}
        >
            {folderName}
        </span>
    );

    const marginLine = (
        <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-9 w-px"
            style={{ backgroundColor: folderColor }}
        />
    );

    const actions = (className?: string) => (
        <div className={cn("flex shrink-0 gap-0", className)}>
            <button
                type="button"
                className={cn(
                    iconButtonClassName,
                    !note.isFavorite && revealClassName,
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
                    !note.isPinned && revealClassName,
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
                    revealClassName,
                    "text-ed-muted enabled:hover:bg-ed-danger-soft enabled:hover:text-ed-danger",
                )}
                aria-label={`Delete ${note.title}`}
                title="Delete note"
                onClick={() => setConfirmOpen(true)}
            >
                <Trash2 size={17} />
            </button>
        </div>
    );

    const confirmDialog = (
        <ConfirmDialog
            open={confirmOpen}
            onOpenChange={setConfirmOpen}
            title="Let this note go?"
            description={`"${title}" will be removed from your notes. This action cannot be undone.`}
            confirmLabel="Delete note"
            loading={deleting}
            onConfirm={handleDelete}
        />
    );

    if (layout === "list") {
        return (
            <>
                <article className="group relative flex items-center gap-4 border-b border-ed-line bg-ed-surface-2 pr-3 transition-colors duration-[180ms] first:rounded-t-xl last:rounded-b-xl hover:bg-[color-mix(in_srgb,var(--surface-2)_84%,var(--surface))]">
                    {marginLine}
                    <Link
                        href={`/note/${note.id}`}
                        className="flex min-w-0 flex-1 items-center gap-4 rounded-[inherit] py-3 pl-13 focus-visible:outline-offset-[-4px]!"
                    >
                        <div className="min-w-0 flex-1">
                            <h3 className="truncate font-editorial text-[16px] font-normal text-ed-ink">
                                {title}
                            </h3>
                            <p className="truncate text-[12px] italic text-ed-muted">{description}</p>
                        </div>
                        <span className="hidden whitespace-nowrap text-[11px] tabular-nums text-ed-muted sm:block">
                            {blocksLabel}
                        </span>
                        <span className="hidden whitespace-nowrap text-[11px] tabular-nums text-ed-muted md:block">
                            Updated {updatedLabel.toLowerCase()}
                        </span>
                        {subject("hidden lg:block")}
                    </Link>
                    {actions()}
                </article>
                {confirmDialog}
            </>
        );
    }

    return (
        <>
            <article className="group relative flex min-w-0 flex-col drop-shadow-md transition-transform duration-200 hover:-rotate-1 motion-reduce:transition-none">
                <div
                    className="relative flex flex-1 flex-col rounded-md bg-ed-surface-2"
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 0 100%)",
                    }}
                >
                    {marginLine}
                    <Link
                        href={`/note/${note.id}`}
                        className="flex min-w-0 flex-1 flex-col rounded-md pb-[52px] pl-12 pr-4 focus-visible:outline-offset-[-4px]!"
                    >
                        {/* Ruled lines behind the title and description */}
                        <div
                            className="pt-9"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(to bottom, transparent 0 27px, var(--line) 27px 28px)",
                                backgroundPositionY: "8px",
                            }}
                        >
                            <h3 className="truncate font-editorial text-[19px] font-normal leading-7 text-ed-ink">
                                {title}
                            </h3>
                            <p className="line-clamp-3 h-21 text-[13px] leading-7 text-ed-muted">
                                {description}
                            </p>
                        </div>
                        <div className="mt-2 text-[11px] tabular-nums text-ed-muted">
                            {blocksLabel}, updated {updatedLabel.toLowerCase()}
                        </div>
                    </Link>

                    {/* Bottom row sits over the link's padding so buttons aren't nested in it */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-3 flex min-h-[33px] items-center justify-between gap-2 pl-12 pr-2">
                        {subject()}
                        {actions("pointer-events-auto ml-auto")}
                    </div>
                </div>

                {/* Folded corner */}
                <span
                    aria-hidden="true"
                    className="absolute right-0 top-0 size-7 rounded-bl-md bg-ed-line"
                    style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
                />
            </article>
            {confirmDialog}
        </>
    );
}
