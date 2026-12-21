"use client";

import type { ReactNode } from "react";
import { Search, StickyNote } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { cn } from "@/lib/utils";
import type { NoteType } from "@/types/custom/notes";
import { CollectionSkeleton } from "./CollectionSkeleton";
import { CollectionToolbar } from "./CollectionToolbar";
import { EmptyState } from "./EmptyState";
import { NoteCard } from "./NoteCard";

interface EmptyCopy {
    title: string;
    description: string;
    actionLabel?: string;
    onAction?: () => void;
    icon?: ReactNode;
    secondaryActionLabel?: string;
    onSecondaryAction?: () => void;
}

interface NoteCollectionProps {
    notes: NoteType[];
    totalCount: number;
    empty: EmptyCopy;
    loading?: boolean;
    heading?: string;
    showToolbar?: boolean;
}

export function NoteCollection({
    notes,
    totalCount,
    empty,
    loading = false,
    heading,
    showToolbar = true,
}: NoteCollectionProps) {
    const layout = useDashboardStore((state) => state.layout);
    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);

    if (loading) {
        return <CollectionSkeleton cards={Math.min(Math.max(totalCount, 3), 6)} />;
    }

    if (notes.length === 0) {
        if (searchQuery.trim()) {
            return (
                <EmptyState
                    title={`No notes match "${searchQuery.trim()}"`}
                    description="Try a shorter phrase, a different keyword, or clear the search to see everything in this collection again."
                    actionLabel="Clear search"
                    onAction={() => setSearchQuery("")}
                    icon={<Search size={25} />}
                />
            );
        }

        return (
            <EmptyState
                title={empty.title}
                description={empty.description}
                actionLabel={empty.actionLabel}
                onAction={empty.onAction}
                secondaryActionLabel={empty.secondaryActionLabel}
                onSecondaryAction={empty.onSecondaryAction}
                icon={empty.icon ?? <StickyNote size={25} />}
            />
        );
    }

    return (
        <section aria-label={heading}>
            {showToolbar && (
                <CollectionToolbar
                    shownCount={notes.length}
                    totalCount={totalCount}
                />
            )}
            <div
                className={cn(
                    "grid",
                    layout === "grid"
                        ? "grid-cols-[repeat(auto-fill,minmax(min(100%,282px),1fr))] gap-[15px] [&>article]:[animation:rise-in_280ms_ease-out_both] [&>article:nth-child(2)]:[animation-delay:35ms] [&>article:nth-child(3)]:[animation-delay:70ms] [&>article:nth-child(4)]:[animation-delay:105ms]"
                        : "grid-cols-1 gap-[9px]",
                )}
                key={layout}
            >
                {notes.map((note) => (
                    <NoteCard key={note.id} note={note} layout={layout} />
                ))}
            </div>
        </section>
    );
}
