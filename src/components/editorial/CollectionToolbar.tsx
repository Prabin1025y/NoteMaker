"use client";

import { LayoutGrid, List } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { cn } from "@/lib/utils";
import type { NoteLayout, NoteSortKey } from "@/types/misc";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "../ui/select";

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
    const setSort = useDashboardStore((state) => state.setSort);
    const setLayout = useDashboardStore((state) => state.setLayout);

    const selectLayout = (nextLayout: NoteLayout) => setLayout(nextLayout);

    const layoutButtonClassName = (isActive: boolean) =>
        cn(
            "inline-flex h-[30px] w-[31px] items-center justify-center rounded-full border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:text-ed-ink",
            isActive && "bg-ed-ink text-ed-bg hover:text-ed-bg",
        );

    return (
        <div className="mb-4 flex min-h-[45px] items-center justify-between gap-4 max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-[10px]">
            <div
                className="min-w-0 text-[0.71rem] font-[650] text-ed-muted"
                aria-live="polite"
            >
                <span>
                    Showing{" "}
                    <strong className="font-extrabold text-ed-ink">
                        {shownCount}
                    </strong>{" "}
                    of{" "}
                    <strong className="font-extrabold text-ed-ink">
                        {totalCount}
                    </strong>
                </span>
            </div>

            <div className="flex items-center gap-2 max-[520px]:w-full">
                <label>
                    <span className="sr-only">Sort notes</span>
                    <Select
                        onValueChange={(value) => setSort(value as NoteSortKey)}
                    >
                        <SelectTrigger size="custom" className="h-[38px] w-full cursor-pointer rounded-full border border-ed-line bg-ed-surface-2 px-[13px] text-[0.7rem]! font-[750]! text-ed-ink-soft outline-none! hover:border-ed-ink-soft focus-visible:border-ed-ink-soft focus-visible:outline-none! max-[520px]:flex-1">
                            <SelectValue placeholder="Select a fruit" />
                        </SelectTrigger>
                        <SelectContent position="popper">
                            <SelectGroup>
                                {sortOptions.map((option) => (
                                    <SelectItem
                                        value={option.value}
                                        key={option.value}
                                    >
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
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
