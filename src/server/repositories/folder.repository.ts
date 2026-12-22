import prisma from "@/lib/prisma";
import type {
    CreateFolderSchemaType,
    UpdateFolderSchemaType,
} from "@/validation/notes";

const folderWithCount = {
    _count: {
        select: { notes: true },
    },
} as const;

export async function findManyByAuthor(authorId: string) {
    return prisma.folder.findMany({
        where: { authorId },
        orderBy: [{ isFavorite: "desc" }, { name: "asc" }],
        include: folderWithCount,
    });
}

export async function findByIdForAuthor(id: string, authorId: string) {
    return prisma.folder.findFirst({
        where: { id, authorId },
        include: folderWithCount,
    });
}

export async function createFolder(
    authorId: string,
    data: CreateFolderSchemaType & { color: string },
) {
    return prisma.folder.create({
        data: {
            name: data.name,
            parentId: data.parentId ?? null,
            color: data.color,
            icon: data.icon ?? null,
            authorId,
        },
        include: folderWithCount,
    });
}

export async function updateFolderForAuthor(
    id: string,
    authorId: string,
    data: UpdateFolderSchemaType,
) {
    // Scope the update to the owner so users can't touch others' folders.
    const result = await prisma.folder.updateMany({
        where: { id, authorId },
        data,
    });

    if (result.count === 0) return null;

    return findByIdForAuthor(id, authorId);
}

export async function findFolderTreeForAuthor(authorId: string) {
    return prisma.folder.findMany({
        where: { authorId },
        select: { id: true, parentId: true },
    });
}

export async function deleteFolderTree(
    authorId: string,
    folderIds: string[],
    leafFirstFolderIds: string[],
) {
    return prisma.$transaction(async (tx) => {
        const notes = await tx.note.deleteMany({
            where: { authorId, folderId: { in: folderIds } },
        });

        let foldersDeleted = 0;
        for (const folderId of leafFirstFolderIds) {
            const result = await tx.folder.deleteMany({
                where: { id: folderId, authorId },
            });
            foldersDeleted += result.count;
        }

        return { foldersDeleted, notesDeleted: notes.count };
    });
}
