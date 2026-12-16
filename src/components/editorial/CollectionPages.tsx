"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    FolderOpen,
    Plus,
    Star,
    StickyNote,
} from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { sortNotes } from "@/utils/UtilFunctions";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { NoteCollection } from "./NoteCollection";
import { filterNotes } from "./utils";

interface CollectionHeaderProps {
    title: string;
    description: string;
    count: number;
    onNew: () => void;
    backTo?: { href: string; label: string };
}

function CollectionHeader({
    title,
    description,
    count,
    onNew,
    backTo,
}: CollectionHeaderProps) {
    return (
        <header className="collection-header">
            <div>
                {backTo && (
                    <Link href={backTo.href} className="back-link collection-back-link">
                        <ArrowLeft size={15} /> {backTo.label}
                    </Link>
                )}
                <div className="collection-title-line">
                    <h1>{title}</h1>
                    <span className="collection-count tabular">
                        {count} note{count === 1 ? "" : "s"}
                    </span>
                </div>
                <p>{description}</p>
            </div>
            <button type="button" className="btn btn-primary" onClick={onNew}>
                <Plus size={17} /> New note
            </button>
        </header>
    );
}

export function AllNotesPage() {
    const router = useRouter();
    const { data: notes = [], isLoading } = useGetAllNotes();
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const sort = useDashboardStore((state) => state.sort);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    const visible = sortNotes(filterNotes(notes, searchQuery), sort);
    const openCreateNote = () => setIsCreateModalOpen(true);

    return (
        <div className="dashboard-page collection-page">
            <CollectionHeader
                title="All notes"
                description="Every page you have started, gathered in one place. Search the collection, change the order, or switch to a compact list."
                count={notes.length}
                onNew={openCreateNote}
            />
            <NoteCollection
                notes={visible}
                totalCount={notes.length}
                loading={isLoading}
                heading="All notes"
                empty={{
                    title: "No notes yet",
                    description:
                        "Start with a lecture, a reading, or a question you want to keep close. Eton Note will take it from there.",
                    actionLabel: "Create your first note",
                    onAction: openCreateNote,
                    icon: <StickyNote size={25} />,
                    secondaryActionLabel: "Back to overview",
                    onSecondaryAction: () => router.push("/dashboard"),
                }}
            />
        </div>
    );
}

export function FavoritesPage() {
    const router = useRouter();
    const { data: notes = [], isLoading } = useGetAllNotes();
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const sort = useDashboardStore((state) => state.sort);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    const favorites = notes.filter((note) => note.isFavorite);
    const visible = sortNotes(filterNotes(favorites, searchQuery), sort);
    const openCreateNote = () => setIsCreateModalOpen(true);

    return (
        <div className="dashboard-page collection-page">
            <CollectionHeader
                title="Favourites"
                description="The explanations, examples, and reminders that keep paying off. Star a note anywhere on your desk to bring it back here."
                count={favorites.length}
                onNew={openCreateNote}
            />
            <NoteCollection
                notes={visible}
                totalCount={favorites.length}
                loading={isLoading}
                heading="Favourite notes"
                empty={{
                    title: "No favourites yet",
                    description:
                        "Star the notes you return to most - an explanation that finally clicked, a method that works, or a line worth keeping close.",
                    actionLabel: "Browse all notes",
                    onAction: () => router.push("/dashboard/notes"),
                    icon: <Star size={25} />,
                    secondaryActionLabel: "Create a note",
                    onSecondaryAction: openCreateNote,
                }}
            />
        </div>
    );
}

export function FolderPage({ folderId }: { folderId: string }) {
    const router = useRouter();
    const { data: notes = [], isLoading: notesLoading } = useGetAllNotes();
    const { data: folders = [], isLoading: foldersLoading } = useGetAllFolders();
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const sort = useDashboardStore((state) => state.sort);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );
    const redirected = useRef(false);

    const folder = folders.find((item) => item.id === folderId);

    useEffect(() => {
        if (!foldersLoading && !folder && !redirected.current) {
            redirected.current = true;
            router.replace("/dashboard/notes");
        }
    }, [folder, foldersLoading, router]);

    if (foldersLoading || !folder) {
        return (
            <div className="dashboard-page collection-page">
                <CollectionSkeleton cards={3} />
            </div>
        );
    }

    const folderNotes = notes.filter((note) => note.folderId === folder.id);
    const visible = sortNotes(filterNotes(folderNotes, searchQuery), sort);
    const openCreateNote = () => setIsCreateModalOpen(true);

    return (
        <div className="dashboard-page collection-page">
            <CollectionHeader
                title={folder.name}
                description={`Everything filed under ${folder.name}. Open a note to revisit it, or add a fresh page to this shelf.`}
                count={folderNotes.length}
                onNew={openCreateNote}
                backTo={{ href: "/dashboard/notes", label: "All notes" }}
            />
            <NoteCollection
                notes={visible}
                totalCount={folderNotes.length}
                loading={notesLoading}
                heading={`${folder.name} notes`}
                empty={{
                    title: `"${folder.name}" is a quiet shelf`,
                    description:
                        "There are no notes filed here yet. Create one directly in this folder, or move your attention back to the full collection.",
                    actionLabel: "Create a note here",
                    onAction: openCreateNote,
                    icon: <FolderOpen size={25} />,
                    secondaryActionLabel: "Back to all notes",
                    onSecondaryAction: () => router.push("/dashboard/notes"),
                }}
            />
        </div>
    );
}
