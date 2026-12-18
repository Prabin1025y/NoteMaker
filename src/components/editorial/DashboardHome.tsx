"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import {
    ArrowUpRight,
    Folder,
    Pin,
    Plus,
    Search,
    StickyNote,
} from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import { greeting, sortNotes } from "@/utils/UtilFunctions";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { CollectionToolbar } from "./CollectionToolbar";
import { EmptyState } from "./EmptyState";
import { NoteCollection } from "./NoteCollection";
import { filterNotes, sortFolders } from "./utils";

const folderTileTones = [
    "bg-[var(--folder-1)]",
    "bg-[var(--folder-2)]",
    "bg-[var(--folder-3)]",
    "bg-[var(--folder-4)]",
] as const;

const folderTileClassName = cn(
    "relative flex min-h-[137px] flex-col rounded-[7px_16px_16px_16px] px-[17px] pb-[14px] pt-4 text-[#261e15]!",
    "transition-[transform,translate,rotate] duration-[210ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
    "before:absolute before:-top-[10px] before:left-0 before:h-[13px] before:w-16 before:rounded-t-[9px] before:bg-[inherit] before:content-['']",
    "hover:-translate-y-1 hover:rotate-[-0.6deg]",
    "max-[520px]:min-h-[126px] max-[520px]:p-[14px]",
);

export function DashboardHome() {
    const { data: session } = useSession();
    const { data: notes = [], isLoading: notesLoading } = useGetAllNotes();
    const { data: folders = [], isLoading: foldersLoading } = useGetAllFolders();
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const sort = useDashboardStore((state) => state.sort);
    const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    const loading = notesLoading || foldersLoading;
    const now = new Date();
    const firstName = session?.user?.name?.split(" ")[0] ?? "there";
    const dateLabel = new Intl.DateTimeFormat("en", {
        weekday: "long",
        month: "long",
        day: "numeric",
    }).format(now);

    const orderedFolders = sortFolders(folders);
    const filtered = filterNotes(notes, searchQuery);
    const visiblePinned = sortNotes(
        filtered.filter((note) => note.isPinned),
        sort,
    );
    const visibleRecent = sortNotes(
        filtered.filter((note) => !note.isPinned),
        sort,
    );
    const visibleCount = visiblePinned.length + visibleRecent.length;
    const isSearching = Boolean(searchQuery.trim());
    const pinnedCount = notes.filter((note) => note.isPinned).length;

    const createFirstNote = () => setIsCreateModalOpen(true);

    return (
        <div className="mx-auto w-full max-w-[1380px] px-[clamp(24px,4vw,54px)] pb-[68px] pt-10 [animation:rise-in_260ms_ease-out] max-[780px]:px-5 max-[780px]:pb-[54px] max-[780px]:pt-[29px] max-[520px]:px-[15px]">
            <header className="relative flex items-end justify-between gap-[30px] border-b border-ed-line pb-[31px] max-[780px]:flex-col max-[780px]:items-start max-[780px]:gap-[22px]">
                <div>
                    <p className="m-0 mb-3 text-[0.68rem] font-extrabold uppercase tracking-[0.09em] text-ed-muted">
                        {dateLabel}
                    </p>
                    <h1 className="m-0 font-editorial text-[clamp(3.25rem,5.4vw,4.75rem)] font-normal leading-[0.92] tracking-[-0.03em] max-[520px]:text-[3.45rem]">
                        {greeting()}, <em className="font-normal text-ed-primary">{firstName}.</em>
                    </h1>
                    <p className="mt-[17px] max-w-[58ch] text-[0.9rem] leading-[1.65] text-ed-ink-soft">
                        {notes.length > 0
                            ? "Your desk is ready. Pick up an open question or start a fresh page."
                            : "A clear desk, a fresh page. Create the first note when you are ready."}
                    </p>
                </div>
                <button
                    type="button"
                    className="mb-[3px] inline-flex min-h-[52px] shrink-0 items-center justify-center gap-[9px] rounded-full border border-transparent bg-ed-primary px-[26px] text-[0.9375rem]! font-[750]! leading-none! tracking-[-0.01em] text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] [transition:transform_180ms_cubic-bezier(0.2,0.8,0.2,1),translate_180ms_cubic-bezier(0.2,0.8,0.2,1),background-color_180ms_ease,border-color_180ms_ease,color_180ms_ease,box-shadow_180ms_ease] enabled:hover:-translate-y-px enabled:hover:bg-ed-primary-hover enabled:active:translate-y-0 disabled:opacity-[0.48] max-[780px]:mb-0 max-[520px]:w-full"
                    onClick={createFirstNote}
                >
                    <Plus size={18} /> Quick create
                </button>
            </header>

            <section className="flex items-center gap-6 border-b border-ed-line px-0.5 py-4 max-[780px]:flex-wrap max-[780px]:items-start max-[780px]:gap-x-[18px] max-[780px]:gap-y-[10px]" aria-label="Workspace summary">
                <div className="inline-flex items-baseline gap-2">
                    <strong className="font-editorial text-[1.55rem] font-normal leading-none text-ed-primary tabular-nums">{notes.length}</strong>
                    <span className="text-[0.71rem] font-[650] text-ed-muted">note{notes.length === 1 ? "" : "s"} on your desk</span>
                </div>
                <i className="size-1 shrink-0 rounded-full bg-ed-line-strong max-[780px]:hidden" aria-hidden="true" />
                <div className="inline-flex items-baseline gap-2">
                    <strong className="font-editorial text-[1.55rem] font-normal leading-none text-ed-primary tabular-nums">{folders.length}</strong>
                    <span className="text-[0.71rem] font-[650] text-ed-muted">
                        folder{folders.length === 1 ? "" : "s"} keeping them close
                    </span>
                </div>
                <i className="size-1 shrink-0 rounded-full bg-ed-line-strong max-[780px]:hidden" aria-hidden="true" />
                <div className="inline-flex items-baseline gap-2">
                    <strong className="font-editorial text-[1.55rem] font-normal leading-none text-ed-primary tabular-nums">{pinnedCount}</strong>
                    <span className="text-[0.71rem] font-[650] text-ed-muted">
                        pinned
                    </span>
                </div>
            </section>

            <section className="mt-[34px]" aria-labelledby="folders-heading">
                <div className="mb-[21px] flex items-center justify-between gap-[18px]">
                    <h2 id="folders-heading" className="m-0 font-editorial text-[1.72rem] font-normal leading-none">Your shelves</h2>
                    <Link href="/dashboard/notes" className="inline-flex shrink-0 items-center gap-[7px] border-b border-ed-line-strong py-1 text-[0.77rem] font-extrabold text-ed-ink! transition-[color,border-color,gap] duration-[160ms] ease-[ease] hover:gap-[10px] hover:border-ed-primary hover:text-ed-primary!">
                        All notes <ArrowUpRight size={15} />
                    </Link>
                </div>
                {orderedFolders.length > 0 ? (
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-x-[13px] gap-y-[17px] pt-[11px] max-[520px]:grid-cols-2 max-[520px]:gap-x-[10px] max-[520px]:gap-y-[15px]">
                        {orderedFolders.map((folder, index) => {
                            const count = notes.filter(
                                (note) => note.folderId === folder.id,
                            ).length;
                            const tone = index % 4;
                            return (
                                <Link
                                    href={`/dashboard/folders/${folder.id}`}
                                    className={cn(folderTileClassName, folderTileTones[tone])}
                                    key={folder.id}
                                >
                                    <span className="flex items-center justify-between">
                                        <Folder size={17} />
                                        {/* {folder.isFavorite && (
                                            <Star
                                                size={14}
                                                fill="currentColor"
                                                aria-label="Favourite folder"
                                            />
                                        )} */}
                                    </span>
                                    <strong className="mt-[13px] font-editorial text-[1.34rem] font-normal leading-[1.05] max-[520px]:text-[1.14rem]">{folder.name}</strong>
                                    <span className="mt-auto flex items-center justify-between pt-3 text-[0.64rem] font-[750]">
                                        {count} note{count === 1 ? "" : "s"}{" "}
                                        <ArrowUpRight size={14} />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <p className="m-0 rounded-[14px] border border-dashed border-ed-line-strong p-[22px] text-[0.8rem] text-ed-muted">
                        No shelves yet. Create your first folder from the sidebar.
                    </p>
                )}
            </section>

            <section className="mt-10" aria-labelledby="notes-heading">
                <div className="mb-[15px] flex items-center justify-between gap-[18px]">
                    <h2 id="notes-heading" className="m-0 font-editorial text-[1.72rem] font-normal leading-none">On the desk</h2>
                    {isSearching && (
                        <span className="font-hand text-[1.08rem] font-semibold text-ed-muted">
                            Filtering by &ldquo;{searchQuery.trim()}&rdquo;
                        </span>
                    )}
                </div>

                {loading ? (
                    <CollectionSkeleton
                        cards={Math.min(Math.max(notes.length, 3), 6)}
                    />
                ) : notes.length === 0 ? (
                    <EmptyState
                        title="Your first page starts here"
                        description="Create a note for a lecture, a reading, or the one question you do not want to forget. A title is optional."
                        actionLabel="Create your first note"
                        onAction={createFirstNote}
                        icon={<StickyNote size={25} />}
                    />
                ) : (
                    <>
                        <CollectionToolbar
                            shownCount={visibleCount}
                            totalCount={notes.length}
                        />
                        {visibleCount === 0 ? (
                            <EmptyState
                                title={`No notes match "${searchQuery.trim()}"`}
                                description="Try a shorter phrase or clear the search to bring your whole desk back."
                                actionLabel="Clear search"
                                onAction={() => setSearchQuery("")}
                                icon={<Search size={25} />}
                            />
                        ) : (
                            <div className="grid gap-[35px]">
                                {visiblePinned.length > 0 && (
                                    <section aria-labelledby="pinned-heading">
                                        <div className="mb-3 flex items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-1">
                                            <h3 id="pinned-heading" className="m-0 inline-flex items-center gap-2 font-editorial text-[1.42rem] font-normal leading-none">
                                                <Pin size={17} fill="currentColor" className="text-ed-primary" />{" "}
                                                Pinned
                                            </h3>
                                            <span className="font-hand text-base font-semibold text-ed-muted">
                                                {visiblePinned.length} pinned note
                                                {visiblePinned.length === 1 ? "" : "s"}
                                            </span>
                                        </div>
                                        <NoteCollection
                                            notes={visiblePinned}
                                            totalCount={notes.length}
                                            showToolbar={false}
                                            heading="Pinned notes"
                                            empty={{
                                                title: "No pinned notes",
                                                description: "",
                                            }}
                                        />
                                    </section>
                                )}

                                {visibleRecent.length > 0 && (
                                    <section aria-labelledby="recent-heading">
                                        <div className="mb-3 flex items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-1">
                                            <h3 id="recent-heading" className="m-0 inline-flex items-center gap-2 font-editorial text-[1.42rem] font-normal leading-none">Recent notes</h3>
                                            {/* <span>
                                                {visibleRecent.length} note
                                                {visibleRecent.length === 1 ? "" : "s"}{" "}
                                                
                                            </span> */}
                                        </div>
                                        <NoteCollection
                                            notes={visibleRecent}
                                            totalCount={notes.length}
                                            showToolbar={false}
                                            heading="Recent notes"
                                            empty={{
                                                title: "No recent notes",
                                                description: "",
                                            }}
                                        />
                                    </section>
                                )}
                            </div>
                        )}
                    </>
                )}
            </section>
        </div>
    );
}
