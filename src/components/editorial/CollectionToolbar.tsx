"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import type { NoteLayout, NoteSortKey } from "@/types/misc";

interface CollectionToolbarProps {
    shownCount: number;
    totalCount: number;
    hideLayoutOnList?: boolean;
}

const sortOptions: Array<{ value: NoteSortKey; label: string }> = [
    { value: "updated", label: "Last edited" },
    { value: "created", label: "Date created" },
    { value: "title", label: "Title A-Z" },
];

export function CollectionToolbar({
    shownCount,
    totalCount,
}: CollectionToolbarProps) {
    const sort = useDashboardStore((state) => state.sort);
    const layout = useDashboardStore((state) => state.layout);
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const setSort = useDashboardStore((state) => state.setSort);
    const setLayout = useDashboardStore((state) => state.setLayout);
    const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);

    const selectLayout = (nextLayout: NoteLayout) => setLayout(nextLayout);

    return (
        <div className="collection-toolbar">
            <div className="collection-toolbar-meta" aria-live="polite">
                {searchQuery.trim() ? (
                    <span className="active-filter-chip">
                        <Search size={13} /> &ldquo;{searchQuery.trim()}&rdquo;
                        <button
                            type="button"
                            onClick={() => setSearchQuery("")}
                            aria-label="Clear search filter"
                        >
                            <X size={13} />
                        </button>
                    </span>
                ) : (
                    <span>
                        Showing <strong>{shownCount}</strong> of{" "}
                        <strong>{totalCount}</strong>
                    </span>
                )}
            </div>

            <div className="collection-toolbar-controls">
                <label className="sort-control">
                    <span className="sr-only">Sort notes</span>
                    <select
                        className="sort-select"
                        value={sort}
                        onChange={(event) =>
                            setSort(event.target.value as NoteSortKey)
                        }
                    >
                        {sortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>
                <div
                    className="layout-toggle"
                    role="group"
                    aria-label="Collection layout"
                >
                    <button
                        type="button"
                        className={layout === "grid" ? "is-active" : undefined}
                        aria-label="Grid layout"
                        aria-pressed={layout === "grid"}
                        onClick={() => selectLayout("grid")}
                    >
                        <LayoutGrid size={16} />
                    </button>
                    <button
                        type="button"
                        className={layout === "list" ? "is-active" : undefined}
                        aria-label="List layout"
                        aria-pressed={layout === "list"}
                        onClick={() => selectLayout("list")}
                    >
                        <List size={17} />
                    </button>
                </div>
            </div>
        </div>
    );
}
