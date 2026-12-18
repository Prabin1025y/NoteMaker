"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { cn } from "@/lib/utils";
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

    const layoutButtonClassName = (isActive: boolean) =>
        cn(
            "inline-flex h-[30px] w-[31px] items-center justify-center rounded-full border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:text-ed-ink",
            isActive && "bg-ed-ink text-ed-bg hover:text-ed-bg",
        );

    return (
        <div className="mb-4 flex min-h-[45px] items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-[10px]">
            <div className="min-w-0 text-[0.71rem] font-[650] text-ed-muted" aria-live="polite">
                {searchQuery.trim() ? (
                    <span className="inline-flex max-w-full items-center gap-[6px] rounded-full border border-ed-line bg-ed-surface-2 py-[5px] pl-[10px] pr-[6px] font-[750] text-ed-ink-soft">
                        <Search size={13} /> &ldquo;{searchQuery.trim()}&rdquo;
                        <button
                            type="button"
                            className="inline-flex size-[23px] items-center justify-center rounded-full border-0 bg-ed-surface-3 text-ed-ink-soft"
                            onClick={() => setSearchQuery("")}
                            aria-label="Clear search filter"
                        >
                            <X size={13} />
                        </button>
                    </span>
                ) : (
                    <span>
                        Showing <strong className="font-extrabold text-ed-ink">{shownCount}</strong> of{" "}
                        <strong className="font-extrabold text-ed-ink">{totalCount}</strong>
                    </span>
                )}
            </div>

            <div className="flex items-center gap-2 max-[520px]:w-full">
                <label>
                    <span className="sr-only">Sort notes</span>
                    <select
                        className="h-[38px] cursor-pointer rounded-full border border-ed-line bg-ed-surface-2 px-[13px] text-[0.7rem]! font-[750]! text-ed-ink-soft outline-none! hover:border-ed-ink-soft focus-visible:border-ed-ink-soft focus-visible:outline-none! max-[520px]:flex-1"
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
                    className="inline-flex gap-[2px] rounded-full border border-ed-line bg-ed-surface-2 p-[3px]"
                    role="group"
                    aria-label="Collection layout"
                >
                    <button
                        type="button"
                        className={layoutButtonClassName(layout === "grid")}
                        aria-label="Grid layout"
                        aria-pressed={layout === "grid"}
                        onClick={() => selectLayout("grid")}
                    >
                        <LayoutGrid size={16} />
                    </button>
                    <button
                        type="button"
                        className={layoutButtonClassName(layout === "list")}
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
