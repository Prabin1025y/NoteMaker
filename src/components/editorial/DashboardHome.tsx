"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import {
    ArrowUpRight,
    Folder,
    Pin,
    Plus,
    Search,
    Star,
    StickyNote,
} from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { greeting, sortNotes } from "@/utils/UtilFunctions";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { CollectionToolbar } from "./CollectionToolbar";
import { EmptyState } from "./EmptyState";
import { NoteCollection } from "./NoteCollection";
import { filterNotes, sortFolders } from "./utils";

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
        <div className="dashboard-page dashboard-home">
            <header className="dash-hero">
                <div className="dash-hero-copy">
                    <p className="dash-date">{dateLabel}</p>
                    <h1>
                        {greeting()}, <em>{firstName}.</em>
                    </h1>
                    <p className="dash-hero-line">
                        {notes.length > 0
                            ? "Your desk is ready. Pick up an open question or start a fresh page."
                            : "A clear desk, a fresh page. Create the first note when you are ready."}
                    </p>
                </div>
                <button
                    type="button"
                    className="btn btn-primary btn-lg dash-quick-create"
                    onClick={createFirstNote}
                >
                    <Plus size={18} /> Quick create
                </button>
                {/* <span className="dash-hero-note" aria-hidden="true">
                    everything in its right place
                </span> */}
            </header>

            <section className="dash-summary-strip" aria-label="Workspace summary">
                <div>
                    <strong className="tabular">{notes.length}</strong>
                    <span>note{notes.length === 1 ? "" : "s"} on your desk</span>
                </div>
                <i aria-hidden="true" />
                <div>
                    <strong className="tabular">{folders.length}</strong>
                    <span>
                        folder{folders.length === 1 ? "" : "s"} keeping them close
                    </span>
                </div>
                <i aria-hidden="true" />
                <div>
                    <strong className="tabular">{pinnedCount}</strong>
                    <span>
                        pinned
                    </span>
                </div>
            </section>

            <section className="folder-tiles-section" aria-labelledby="folders-heading">
                <div className="dash-section-title">
                    <h2 id="folders-heading">Your shelves</h2>
                    <Link href="/dashboard/notes" className="text-link">
                        All notes <ArrowUpRight size={15} />
                    </Link>
                </div>
                {orderedFolders.length > 0 ? (
                    <div className="folder-tiles">
                        {orderedFolders.map((folder, index) => {
                            const count = notes.filter(
                                (note) => note.folderId === folder.id,
                            ).length;
                            const tone = (index % 4) + 1;
                            return (
                                <Link
                                    href={`/dashboard/folders/${folder.id}`}
                                    className={`folder-tile folder-tile--${tone}`}
                                    key={folder.id}
                                >
                                    <span className="folder-tile-top">
                                        <Folder size={17} />
                                        {/* {folder.isFavorite && (
                                            <Star
                                                size={14}
                                                fill="currentColor"
                                                aria-label="Favourite folder"
                                            />
                                        )} */}
                                    </span>
                                    <strong>{folder.name}</strong>
                                    <span className="folder-tile-foot">
                                        {count} note{count === 1 ? "" : "s"}{" "}
                                        <ArrowUpRight size={14} />
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <p className="dash-inline-empty">
                        No shelves yet. Create your first folder from the sidebar.
                    </p>
                )}
            </section>

            <section className="dashboard-notes" aria-labelledby="notes-heading">
                <div className="dash-section-title dash-section-title--notes">
                    <h2 id="notes-heading">On the desk</h2>
                    {isSearching && (
                        <span className="dash-search-note">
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
                            <div className="dashboard-note-sections">
                                {visiblePinned.length > 0 && (
                                    <section aria-labelledby="pinned-heading">
                                        <div className="note-section-head">
                                            <h3 id="pinned-heading">
                                                <Pin size={17} fill="currentColor" />{" "}
                                                Pinned
                                            </h3>
                                            <span>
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
                                        <div className="note-section-head">
                                            <h3 id="recent-heading">Recent notes</h3>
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
