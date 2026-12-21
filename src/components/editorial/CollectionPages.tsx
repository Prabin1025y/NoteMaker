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
import { cn } from "@/lib/utils";
import { sortNotes } from "@/utils/UtilFunctions";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { NoteCollection } from "./NoteCollection";
import { filterNotes } from "./utils";

const dashboardPageClassName =
    "mx-auto w-full max-w-[1380px] px-[clamp(24px,4vw,54px)] pb-[68px] pt-10 [animation:rise-in_300ms_ease-out] max-[780px]:px-5 max-[780px]:pb-[54px] max-[780px]:pt-[29px] max-[520px]:px-[15px]";

const primaryButtonClassName =
    "inline-flex min-h-[44px] flex-none items-center justify-center gap-[9px] rounded-full border border-transparent bg-ed-primary px-5 text-[0.875rem]! font-[750]! leading-none! tracking-[-0.01em] text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] [transition:transform_180ms_cubic-bezier(0.2,0.8,0.2,1),translate_180ms_cubic-bezier(0.2,0.8,0.2,1),background-color_180ms_ease,border-color_180ms_ease,color_180ms_ease,box-shadow_180ms_ease] enabled:hover:-translate-y-px enabled:hover:bg-ed-primary-hover enabled:active:translate-y-0 disabled:opacity-[0.48]";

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
        <header className="flex items-end justify-between gap-[30px] border-b border-ed-line pb-7 max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-5">
            <div>
                {backTo && (
                    <Link href={backTo.href} className="mb-[19px] inline-flex items-center gap-[7px] text-[0.76rem] font-[750] text-ed-muted! transition-[color,gap] duration-[160ms] ease-[ease] hover:gap-[10px] hover:text-ed-primary!">
                        <ArrowLeft size={15} /> {backTo.label}
                    </Link>
                )}
                <div className="flex flex-wrap items-center gap-[13px]">
                    <h1 className="m-0 font-editorial text-[clamp(3.15rem,5.5vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.03em]">{title}</h1>
                    <span className="inline-flex h-7 items-center rounded-full bg-ed-surface-3 px-[11px] text-[0.64rem] font-[750] text-ed-ink-soft rotate-[-2deg] tabular-nums">
                        {count} note{count === 1 ? "" : "s"}
                    </span>
                </div>
                <p className="mt-[15px] mb-0 max-w-[66ch] text-[0.84rem] leading-[1.65] text-ed-muted">{description}</p>
            </div>
            <button type="button" className={cn(primaryButtonClassName, "mb-0.5 max-[780px]:w-full")} onClick={onNew}>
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
        <div className={dashboardPageClassName}>
            <CollectionHeader
                title="All notes"
                description="Every page you have started, gathered in one place. Search the collection, change the order, or switch to a compact list."
                count={notes.length}
                onNew={openCreateNote}
            />
            <div className="mt-[22px]">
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
        <div className={dashboardPageClassName}>
            <CollectionHeader
                title="Favourites"
                description="The explanations, examples, and reminders that keep paying off. Star a note anywhere on your desk to bring it back here."
                count={favorites.length}
                onNew={openCreateNote}
            />
            <div className="mt-[22px]">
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
            <div className={dashboardPageClassName}>
                <div className="mt-[22px]">
                    <CollectionSkeleton cards={3} />
                </div>
            </div>
        );
    }

    const folderNotes = notes.filter((note) => note.folderId === folder.id);
    const visible = sortNotes(filterNotes(folderNotes, searchQuery), sort);
    const openCreateNote = () => setIsCreateModalOpen(true);

    return (
        <div className={dashboardPageClassName}>
            <CollectionHeader
                title={folder.name}
                description={`Everything filed under ${folder.name}. Open a note to revisit it, or add a fresh page to this shelf.`}
                count={folderNotes.length}
                onNew={openCreateNote}
                backTo={{ href: "/dashboard/notes", label: "All notes" }}
            />
            <div className="mt-[22px]">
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
        </div>
    );
}
