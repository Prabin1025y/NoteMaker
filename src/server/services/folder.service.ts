import { GeneralBadRequestError } from "@/lib/Error/custom-errors";
import {
    FOLDER_COLORS,
    pickFolderColor,
    type FolderColorKey,
} from "@/utils/folderColors";
import type {
    CreateFolderSchemaType,
    UpdateFolderSchemaType,
} from "@/validation/notes";
import * as folderRepository from "../repositories/folder.repository";

/** Normalize an incoming color: keep it only if it's a known palette key. */
function normalizeColor(color: string | null | undefined): FolderColorKey | null {
    if (color && color in FOLDER_COLORS) {
        return color as FolderColorKey;
    }
    return null;
}

export async function listFolders(authorId: string) {
    return folderRepository.findManyByAuthor(authorId);
}

export async function createFolder(
    authorId: string,
    data: CreateFolderSchemaType,
) {
    if (data.parentId) {
        await validateFolderParent(null, data.parentId, authorId);
    }

    // Honor an explicit valid color; otherwise assign a stable one from the name.
    const color = normalizeColor(data.color) ?? pickFolderColor(data.name);

    return folderRepository.createFolder(authorId, {
        name: data.name,
        icon: data.icon,
        color,
        parentId: data.parentId ?? null,
    });
}

export async function updateFolder(
    id: string,
    authorId: string,
    data: UpdateFolderSchemaType,
) {
    const existing = await folderRepository.findByIdForAuthor(id, authorId);
    if (!existing) return null;

    if (data.parentId) {
        await validateFolderParent(id, data.parentId, authorId);
    }

    // If a color is supplied, keep it only when it maps to a real palette key.
    const patch: UpdateFolderSchemaType = { ...data };
    if (typeof patch.color !== "undefined") {
        patch.color = normalizeColor(patch.color);
    }

    return folderRepository.updateFolderForAuthor(id, authorId, patch);
}

export async function deleteFolder(id: string, authorId: string) {
    // Note.folderId is required, so deleting a folder would cascade-delete its
    // notes. Guard against accidental data loss by refusing non-empty folders.
    const noteCount = await folderRepository.countNotesInFolder(id, authorId);
    if (noteCount > 0) {
        throw new GeneralBadRequestError(
            `This folder still has ${noteCount} note${
                noteCount === 1 ? "" : "s"
            }. Move or delete them before deleting the folder.`,
        );
    }

    const childCount = await folderRepository.countChildrenInFolder(id, authorId);
    if (childCount > 0) {
        throw new GeneralBadRequestError(
            `This folder still has ${childCount} child folder${
                childCount === 1 ? "" : "s"
            }. Move or delete ${childCount === 1 ? "it" : "them"} before deleting the folder.`,
        );
    }

    return folderRepository.deleteFolderForAuthor(id, authorId);
}

async function validateFolderParent(
    folderId: string | null,
    parentId: string,
    authorId: string,
) {
    if (folderId === parentId) {
        throw new GeneralBadRequestError(
            "A folder cannot be moved inside itself.",
        );
    }

    const visited = new Set<string>();
    let currentId: string | null = parentId;

    while (currentId) {
        if (currentId === folderId) {
            throw new GeneralBadRequestError(
                "A folder cannot be moved inside one of its child folders.",
            );
        }
        if (visited.has(currentId)) {
            throw new GeneralBadRequestError(
                "The folder hierarchy contains a cycle.",
            );
        }
        visited.add(currentId);

        const current = await folderRepository.findByIdForAuthor(
            currentId,
            authorId,
        );
        if (!current) {
            throw new GeneralBadRequestError("Parent folder not found.");
        }
        currentId = current.parentId;
    }
}
