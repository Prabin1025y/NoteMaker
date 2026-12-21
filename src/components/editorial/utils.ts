import type { NoteType } from "@/types/custom/notes";
import type { FolderOption } from "@/types/misc";

export function filterNotes(notes: NoteType[], query: string) {
    const tokens = query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
    if (tokens.length === 0) return notes;

    return notes.filter((note) => {
        const searchable = `${note.title} ${note.description}`.toLowerCase();
        return tokens.every((token) => searchable.includes(token));
    });
}

export function sortFolders(folders: FolderOption[]) {
    return [...folders].sort((left, right) => {
        if (Boolean(left.isFavorite) !== Boolean(right.isFavorite)) {
            return Number(Boolean(right.isFavorite)) - Number(Boolean(left.isFavorite));
        }
        return (
            left.name.localeCompare(right.name, undefined, {
                sensitivity: "base",
            }) || left.id.localeCompare(right.id)
        );
    });
}

export function getFolderName(folders: FolderOption[], folderId: string | null | undefined) {
    if (!folderId) return "Unfiled";
    return folders.find((folder) => folder.id === folderId)?.name ?? "Unfiled";
}

export function formatUpdated(value: Date | string, now = new Date()) {
    const date = new Date(value);
    const difference = now.getTime() - date.getTime();
    const minutes = Math.max(0, Math.floor(difference / 60_000));

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hr${hours === 1 ? "" : "s"} ago`;

    const startOfToday = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
    );
    const startOfDate = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
    );
    const days = Math.round(
        (startOfToday.getTime() - startOfDate.getTime()) / 86_400_000,
    );

    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;

    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: date.getFullYear() === now.getFullYear() ? undefined : "numeric",
    }).format(date);
}

export function getErrorMessage(error: unknown, fallback: string) {
    return error instanceof Error && error.message ? error.message : fallback;
}
