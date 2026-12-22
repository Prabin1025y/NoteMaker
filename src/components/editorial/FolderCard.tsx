import Link from "next/link";
import { ArrowUpRight, Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";

const folderTileTones = [
    "bg-[var(--folder-1)]",
    "bg-[var(--folder-2)]",
    "bg-[var(--folder-3)]",
    "bg-[var(--folder-4)]",
] as const;

const folderTileClassName = cn(
    "relative flex min-h-[137px]  flex-col rounded-[7px_16px_16px_16px] px-[17px] pb-[14px] pt-4 text-[#261e15]!",
    "transition-[transform,translate,rotate] duration-[210ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
    "before:absolute before:-top-[10px] before:left-0 before:h-[13px] before:w-16 before:rounded-t-[9px] before:bg-[inherit] before:content-['']",
    "hover:-translate-y-1 hover:rotate-[-0.6deg]",
    "max-[520px]:min-h-[126px] max-[520px]:p-[14px]",
);

export const folderCardGridClassName =
    "grid grid-cols-[repeat(auto-fit,minmax(170px,200px))] gap-x-[13px] gap-y-[17px] pt-[11px] max-[520px]:grid-cols-2 max-[520px]:gap-x-[10px] max-[520px]:gap-y-[15px]";

interface FolderCardProps {
    folder: FolderOption;
    noteCount: number;
    childCount?: number;
    contextLabel?: string;
    tone?: number;
}

export function FolderCard({
    folder,
    noteCount,
    childCount = 0,
    contextLabel,
    tone = 0,
}: FolderCardProps) {
    const safeTone = ((tone % folderTileTones.length) + folderTileTones.length) % folderTileTones.length;

    return (
        <Link
            href={`/dashboard/folders/${folder.id}`}
            className={cn(folderTileClassName, folderTileTones[safeTone])}
        >
            <span className="flex items-center justify-between">
                <Folder size={17} />
            </span>
            <strong className="mt-[13px] truncate font-editorial text-[1.34rem] font-normal leading-[1.05] max-[520px]:text-[1.14rem]">
                {folder.name}
            </strong>
            {contextLabel && (
                <span
                    className="mt-[4px] truncate text-[0.58rem] font-[650] text-[#261e15]/65"
                    title={contextLabel}
                >
                    {contextLabel}
                </span>
            )}
            <span className="mt-auto flex min-w-0 items-center justify-between gap-2 pt-3 text-[0.64rem] font-[750]">
                <span className="min-w-0 truncate">
                    {noteCount} note{noteCount === 1 ? "" : "s"}
                    {childCount > 0 && (
                        <>
                            {" "}&middot; {childCount} folder{childCount === 1 ? "" : "s"}
                        </>
                    )}
                </span>
                <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
            </span>
        </Link>
    );
}
