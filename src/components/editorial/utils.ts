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

export type FolderTreeNode = FolderOption & {
    children: FolderTreeNode[];
};

export function buildFolderTree(
    folders: FolderOption[],
    parentId: string | null = null,
    visited = new Set<string>(),
): FolderTreeNode[] {
    const folderById = new Map(folders.map((folder) => [folder.id, folder]));
    const effectiveParentId = (folder: FolderOption) => {
        if (!folder.parentId || folder.parentId === folder.id) return null;
        const parent = folderById.get(folder.parentId);
        return parent && parent.parentId !== folder.id ? parent.id : null;
    };

    if (parentId === null) {
        visited = new Set<string>();
    }

    return sortFolders(
        folders.filter(
            (folder) =>
                effectiveParentId(folder) === parentId &&
                !visited.has(folder.id),
        ),
    ).map((folder) => {
        const nextVisited = new Set(visited);
        nextVisited.add(folder.id);
        return {
            ...folder,
            children: buildFolderTree(folders, folder.id, nextVisited),
        };
    });
}

export function getFolderPath(
    folders: FolderOption[],
    folderId: string | null | undefined,
    separator = " / ",
): string {
    if (!folderId) return "";

    const byId = new Map(folders.map((folder) => [folder.id, folder]));
    const names: string[] = [];
    const visited = new Set<string>();
    let current = byId.get(folderId);

    while (current && !visited.has(current.id)) {
        visited.add(current.id);
        names.unshift(current.name);
        current = current.parentId ? byId.get(current.parentId) : undefined;
    }

    return names.join(separator);
}

export function getDescendantIds(
    folders: FolderOption[],
    folderId: string,
): Set<string> {
    const descendants = new Set<string>();
    let found = true;

    while (found) {
        found = false;
        for (const folder of folders) {
            if (
                folder.id !== folderId &&
                folder.parentId &&
                (folder.parentId === folderId ||
                    descendants.has(folder.parentId)) &&
                !descendants.has(folder.id)
            ) {
                descendants.add(folder.id);
                found = true;
            }
        }
    }

    return descendants;
}

export function sortFoldersByPath(
    folders: FolderOption[],
): FolderOption[] {
    return [...folders].sort((left, right) =>
        getFolderPath(folders, left.id).localeCompare(
            getFolderPath(folders, right.id),
            undefined,
            { sensitivity: "base" },
        ),
    );
}

function getFolderRecency(folder: FolderOption) {
    const updatedAt = folder.updatedAt
        ? new Date(folder.updatedAt).getTime()
        : Number.NaN;
    const createdAt = folder.createdAt
        ? new Date(folder.createdAt).getTime()
        : Number.NaN;

    return Math.max(
        Number.isNaN(updatedAt) ? 0 : updatedAt,
        Number.isNaN(createdAt) ? 0 : createdAt,
    );
}

export function sortFoldersByRecent(folders: FolderOption[]) {
    return [...folders].sort((left, right) => {
        const recencyDifference = getFolderRecency(right) - getFolderRecency(left);
        if (recencyDifference !== 0) return recencyDifference;

        return (
            getFolderPath(folders, left.id).localeCompare(
                getFolderPath(folders, right.id),
                undefined,
                { sensitivity: "base" },
            ) || left.id.localeCompare(right.id)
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
