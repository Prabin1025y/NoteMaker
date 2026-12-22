"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    ArrowLeft,
    FolderOpen,
    FolderPlus,
    Plus,
    Search,
    Star,
    StickyNote,
    X,
} from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";
import { sortNotes } from "@/utils/UtilFunctions";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { EmptyState } from "./EmptyState";
import { FolderDialog } from "./FolderDialog";
import { FolderCard, folderCardGridClassName } from "./FolderCard";
import { NoteCollection } from "./NoteCollection";
import { filterNotes, sortFolders } from "./utils";

const dashboardPageClassName =
    "mx-auto w-full max-w-[1380px] px-[clamp(24px,4vw,54px)] pb-[68px] pt-10 [animation:rise-in_300ms_ease-out] max-[780px]:px-5 max-[780px]:pb-[54px] max-[780px]:pt-[29px] max-[520px]:px-[15px]";

const primaryButtonClassName =
    "inline-flex min-h-[44px] flex-none items-center justify-center gap-[9px] rounded-full border border-transparent bg-ed-primary px-5 text-[0.875rem]! font-[750]! leading-none! tracking-[-0.01em] text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] [transition:transform_180ms_cubic-bezier(0.2,0.8,0.2,1),translate_180ms_cubic-bezier(0.2,0.8,0.2,1),background-color_180ms_ease,border-color_180ms_ease,color_180ms_ease,box-shadow_180ms_ease] enabled:hover:-translate-y-px enabled:hover:bg-ed-primary-hover enabled:active:translate-y-0 disabled:opacity-[0.48]";

interface CollectionHeaderProps {
    title: string;
    description?: string;
    count: number;
    onNew: () => void;
    onNewFolder?: () => void;
    newFolderLabel?: string;
    backTo?: { href: string; label: string };
    breadCrumbData?: {
        parents: { id: string; label: string; link: string }[];
        label: string;
    };
}

function CollectionHeader({
    title,
    description,
    count,
    onNew,
    onNewFolder,
    newFolderLabel = "New folder",
    backTo,
    breadCrumbData,
}: CollectionHeaderProps) {
    return (
        <header className="flex items-end justify-between gap-[30px] border-b border-ed-line pb-7 max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-5">
            <div>
                {backTo && (
                    <Link
                        href={backTo.href}
                        className="mb-[19px] inline-flex items-center gap-[7px] text-[0.76rem] font-[750] text-ed-muted! transition-[color,gap] duration-[160ms] ease-[ease] hover:gap-[10px] hover:text-ed-primary!"
                    >
                        <ArrowLeft size={15} /> {backTo.label}
                    </Link>
                )}
                {breadCrumbData && (
                    <div className="mb-[19px] inline-flex items-center gap-[7px] text-[0.76rem] font-[750] text-ed-muted! transition-[color,gap] duration-[160ms] ease-[ease] hover:gap-[10px] hover:text-ed-primary!">
                        <div
                            className="flex flex-wrap items-center gap-[5px] text-ed-muted"
                            aria-label="Folder location"
                        >
                            <Link
                                href="/dashboard"
                                className="transition-colors hover:text-ed-primary"
                            >
                                Home
                            </Link>
                            {breadCrumbData.parents.map((element) => (
                                <span
                                    key={element.id}
                                    className="inline-flex items-center gap-[5px]"
                                >
                                    <span aria-hidden="true">/</span>
                                    <Link
                                        href={element.link}
                                        className="transition-colors hover:text-ed-primary"
                                    >
                                        {element.label}
                                    </Link>
                                </span>
                            ))}
                            <span className="inline-flex items-center gap-[5px]">
                                <span aria-hidden="true">/</span>
                                <span className="text-ed-ink-soft">
                                    {breadCrumbData.label}
                                </span>
                            </span>
                        </div>
                    </div>
                )}
                <div className="flex flex-wrap items-center gap-[13px]">
                    <h1 className="m-0 font-editorial text-[clamp(3.15rem,5.5vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.03em]">
                        {title}
                    </h1>
                    {/* <span className="inline-flex h-7 items-center rounded-full bg-ed-surface-3 px-[11px] text-[0.64rem] font-[750] text-ed-ink-soft rotate-[-2deg] tabular-nums">
                        {count} note{count === 1 ? "" : "s"}
                    </span> */}
                </div>
                {description && (
                    <p className="mt-[15px] mb-0 max-w-[66ch] text-[0.84rem] leading-[1.65] text-ed-muted">
                        {description}
                    </p>
                )}
            </div>
            <div className="flex flex-wrap items-center justify-end gap-[9px] max-[780px]:w-full">
                {onNewFolder && (
                    <button
                        type="button"
                        className="inline-flex min-h-[44px] flex-none items-center justify-center gap-[8px] rounded-full border border-ed-line-strong bg-ed-surface-2 px-5 text-[0.84rem] font-[750] leading-none text-ed-ink transition-[transform,background-color,border-color] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-px hover:border-ed-ink hover:bg-ed-surface enabled:active:translate-y-0 max-[780px]:flex-1"
                        onClick={onNewFolder}
                    >
                        <FolderPlus size={16} /> {newFolderLabel}
                    </button>
                )}
                <button
                    type="button"
                    className={cn(
                        primaryButtonClassName,
                        "mb-0 max-[780px]:flex-1",
                    )}
                    onClick={onNew}
                >
                    <Plus size={17} /> New note
                </button>
            </div>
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
                description="Every page you have started, gathered in one place."
                count={notes.length}
                onNew={openCreateNote}
                breadCrumbData={{label: "All Notes", parents:[]}}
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
                description="Star a note anywhere on your desk to bring it back here."
                count={favorites.length}
                onNew={openCreateNote}
                breadCrumbData={{label: "Favourites", parents: []}}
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

export function FoldersPage() {
    const [folderDialogOpen, setFolderDialogOpen] = useState(false);
    const [folderQuery, setFolderQuery] = useState("");
    const { data: folders = [], isLoading: foldersLoading } =
        useGetAllFolders();
    const { data: notes = [], isLoading: notesLoading } = useGetAllNotes();

    const loading = foldersLoading || notesLoading;
    const topLevelFolders = sortFolders(
        folders.filter((folder) => !folder.parentId),
    );
    const searchTokens = folderQuery
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
    const visibleFolders = topLevelFolders.filter((folder) => {
        if (searchTokens.length === 0) return true;
        const searchable = folder.name.toLowerCase();
        return searchTokens.every((token) => searchable.includes(token));
    });

    return (
        <div className={dashboardPageClassName}>
            <header className="flex items-end justify-between gap-[30px] border-b border-ed-line pb-7 max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-5">
                <div>
                    <div className="flex flex-wrap items-center gap-[13px]">
                        <h1 className="m-0 font-editorial text-[clamp(3.15rem,5.5vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.03em]">
                            Folders
                        </h1>
                        {/* <span className="inline-flex h-7 rotate-[-2deg] items-center rounded-full bg-ed-surface-3 px-[11px] text-[0.64rem] font-[750] tabular-nums text-ed-ink-soft">
                            {topLevelFolders.length} folder
                            {topLevelFolders.length === 1 ? "" : "s"}
                        </span> */}
                    </div>
                    <p className="mb-0 mt-[15px] max-w-[66ch] text-[0.84rem] leading-[1.65] text-ed-muted">
                        Browse the top-level folders on your desk.
                    </p>
                </div>
                <button
                    type="button"
                    className={cn(
                        primaryButtonClassName,
                        "mb-0 max-[780px]:w-full",
                    )}
                    onClick={() => setFolderDialogOpen(true)}
                >
                    <FolderPlus size={17} /> New folder
                </button>
            </header>

            <div className="mt-[22px] flex min-h-[45px] items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-stretch">
                <div
                    className="min-w-0 text-[0.71rem] font-[650] text-ed-muted"
                    aria-live="polite"
                >
                    {searchTokens.length > 0 ? (
                        <span>
                            Showing{" "}
                            <strong className="font-extrabold text-ed-ink">
                                {visibleFolders.length}
                            </strong>{" "}
                            of{" "}
                            <strong className="font-extrabold text-ed-ink">
                                {topLevelFolders.length}
                            </strong>{" "}
                            top-level folders
                        </span>
                    ) : (
                        <span>
                            All {topLevelFolders.length} top-level folder
                            {topLevelFolders.length === 1 ? "" : "s"}
                        </span>
                    )}
                </div>
                <div className="flex h-[40px] w-full max-w-[320px] items-center gap-[8px] rounded-full border border-ed-line bg-ed-surface-2 px-[13px] text-ed-muted transition-[border-color,box-shadow] duration-[160ms] ease-[ease] focus-within:border-ed-focus focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--focus)_15%,transparent)] max-[520px]:max-w-none">
                    <Search
                        size={15}
                        aria-hidden="true"
                    />
                    <input
                        className="min-w-0 flex-1 border-0 bg-transparent text-[0.74rem] font-[650] text-ed-ink outline-none placeholder:text-ed-muted placeholder:opacity-[0.86]"
                        value={folderQuery}
                        onChange={(event) => setFolderQuery(event.target.value)}
                        placeholder="Search top-level folders..."
                        aria-label="Search top-level folders by name"
                    />
                    {folderQuery && (
                        <button
                            type="button"
                            className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-0 bg-ed-surface-3 text-ed-ink-soft transition-colors hover:text-ed-ink"
                            onClick={() => setFolderQuery("")}
                            aria-label="Clear folder search"
                        >
                            <X size={13} />
                        </button>
                    )}
                </div>
            </div>

            <div className="mt-2">
                {loading ? (
                    <CollectionSkeleton cards={6} />
                ) : topLevelFolders.length === 0 ? (
                    <EmptyState
                        title="No top-level folders yet"
                        description="Create a folder for a subject, project, or reading list. You can add more folders inside it whenever your notes need another level."
                        actionLabel="Create your first folder"
                        onAction={() => setFolderDialogOpen(true)}
                        icon={<FolderOpen size={25} />}
                    />
                ) : visibleFolders.length === 0 ? (
                    <EmptyState
                        title={`No top-level folders match "${folderQuery.trim()}"`}
                        description="Try a shorter word or clear the search to bring every top-level folder back."
                        actionLabel="Clear search"
                        onAction={() => setFolderQuery("")}
                        icon={<Search size={25} />}
                    />
                ) : (
                    <div className={folderCardGridClassName}>
                        {visibleFolders.map((folder, index) => {
                            const noteCount = notes.filter(
                                (note) => note.folderId === folder.id,
                            ).length;
                            const nestedCount = folders.filter(
                                (item) => item.parentId === folder.id,
                            ).length;

                            return (
                                <FolderCard
                                    key={folder.id}
                                    folder={folder}
                                    noteCount={noteCount}
                                    childCount={nestedCount}
                                    tone={index}
                                />
                            );
                        })}
                    </div>
                )}
            </div>

            <FolderDialog
                key={
                    folderDialogOpen ? "create-root-open" : "create-root-closed"
                }
                mode="create"
                open={folderDialogOpen}
                onOpenChange={setFolderDialogOpen}
                initialParentId={null}
            />
        </div>
    );
}

export function FolderPage({ folderId }: { folderId: string }) {
    const [folderDialogOpen, setFolderDialogOpen] = useState(false);
    const router = useRouter();
    const { data: notes = [], isLoading: notesLoading } = useGetAllNotes();
    const { data: folders = [], isLoading: foldersLoading } =
        useGetAllFolders();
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
            router.replace("/dashboard/folders");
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
    const childFolders = sortFolders(
        folders.filter((item) => item.parentId === folder.id),
    );
    const visible = sortNotes(filterNotes(folderNotes, searchQuery), sort);
    const openCreateNote = () => setIsCreateModalOpen(true);
    const ancestors: FolderOption[] = [];
    const seenAncestors = new Set<string>();
    let ancestorId: string | null | undefined = folder.parentId;
    while (ancestorId && !seenAncestors.has(ancestorId)) {
        seenAncestors.add(ancestorId);
        const ancestor = folders.find((item) => item.id === ancestorId);
        if (!ancestor) break;
        ancestors.unshift(ancestor);
        ancestorId = ancestor.parentId;
    }
    const parentFolder = ancestors[ancestors.length - 1];

    return (
        <div className={dashboardPageClassName}>
            <CollectionHeader
                title={folder.name}
                count={folderNotes.length}
                onNew={openCreateNote}
                onNewFolder={() => setFolderDialogOpen(true)}
                // backTo={
                //     parentFolder
                //         ? {
                //               href: `/dashboard/folders/${parentFolder.id}`,
                //               label: `Back to ${parentFolder.name}`,
                //           }
                //         : { href: "/dashboard/folders", label: "Folders" }
                // }
                breadCrumbData={{
                    label: folder.name,
                    parents: [{id: "1", link: "/dashboard/folders", label: "Folders"}, ...ancestors.map(ancestor => ({id: ancestor.id, link: `/dashboard/folders/${ancestor.id}`, label: ancestor.name}))]
                }}
                // BreadCrumb={
                //     <div
                //         className="flex flex-wrap items-center gap-[5px] text-ed-muted"
                //         aria-label="Folder location"
                //     >
                //         <Link
                //             href="/dashboard"
                //             className="transition-colors hover:text-ed-primary"
                //         >
                //             Home
                //         </Link>
                //         <span aria-hidden="true">/</span>
                //         <Link
                //             href="/dashboard/folders"
                //             className="transition-colors hover:text-ed-primary"
                //         >
                //             Folders
                //         </Link>
                //         {ancestors.map((ancestor) => (
                //             <span
                //                 key={ancestor.id}
                //                 className="inline-flex items-center gap-[5px]"
                //             >
                //                 <span aria-hidden="true">/</span>
                //                 <Link
                //                     href={`/dashboard/folders/${ancestor.id}`}
                //                     className="transition-colors hover:text-ed-primary"
                //                 >
                //                     {ancestor.name}
                //                 </Link>
                //             </span>
                //         ))}
                //         <span className="inline-flex items-center gap-[5px]">
                //             <span aria-hidden="true">/</span>
                //             <span className="text-ed-ink-soft">
                //                 {folder.name}
                //             </span>
                //         </span>
                //     </div>
                // }
            />
            {childFolders.length > 0 && (
                <section
                    className="mt-[22px]"
                    aria-labelledby="child-folders-heading"
                >
                    <div className="mb-[10px] flex items-center justify-between gap-4">
                        <h2
                            id="child-folders-heading"
                            className="m-0 font-editorial text-[1.28rem] font-normal leading-none"
                        >
                            Folders inside {folder.name}
                        </h2>
                        <button
                            type="button"
                            className="inline-flex items-center gap-[6px] rounded-full border-0 bg-transparent px-2 py-1 text-[0.7rem] font-extrabold text-ed-ink-soft transition-colors hover:bg-ed-surface-3 hover:text-ed-ink"
                            onClick={() => setFolderDialogOpen(true)}
                        >
                            <FolderPlus size={14} /> Add folder
                        </button>
                    </div>
                    <div className={folderCardGridClassName}>
                        {childFolders.map((child, index) => {
                            const count = notes.filter(
                                (note) => note.folderId === child.id,
                            ).length;
                            const nestedCount = folders.filter(
                                (item) => item.parentId === child.id,
                            ).length;
                            return (
                                <FolderCard
                                    key={child.id}
                                    folder={child}
                                    noteCount={count}
                                    childCount={nestedCount}
                                    tone={index}
                                />
                            );
                        })}
                    </div>
                </section>
            )}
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
                        secondaryActionLabel: "Browse folders",
                        onSecondaryAction: () =>
                            router.push("/dashboard/folders"),
                    }}
                />
            </div>
            <FolderDialog
                key={folderDialogOpen ? `create-${folder.id}` : "closed"}
                mode="create"
                open={folderDialogOpen}
                onOpenChange={setFolderDialogOpen}
                initialParentId={folder.id}
            />
        </div>
    );
}
