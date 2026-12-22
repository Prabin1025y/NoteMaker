// import Link from "next/link";
// import { ArrowUpRight, Folder } from "lucide-react";
// import { cn } from "@/lib/utils";
// import type { FolderOption } from "@/types/misc";

// const folderTileTones = [
//     "bg-[var(--folder-1)]",
//     "bg-[var(--folder-2)]",
//     "bg-[var(--folder-3)]",
//     "bg-[var(--folder-4)]",
// ] as const;

// const folderTileClassName = cn(
//     "relative flex min-h-[137px]  flex-col rounded-[7px_16px_16px_16px] px-[17px] pb-[14px] pt-4 text-[#261e15]!",
//     "transition-[transform,translate,rotate] duration-[210ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
//     "before:absolute before:-top-[10px] before:left-0 before:h-[13px] before:w-16 before:rounded-t-[9px] before:bg-[inherit] before:content-['']",
//     "hover:-translate-y-1 hover:rotate-[-0.6deg]",
//     "max-[520px]:min-h-[126px] max-[520px]:p-[14px]",
// );

// export const folderCardGridClassName =
//     "grid grid-cols-[repeat(auto-fit,minmax(170px,200px))] gap-x-[13px] gap-y-[17px] pt-[11px] max-[520px]:grid-cols-2 max-[520px]:gap-x-[10px] max-[520px]:gap-y-[15px]";

// interface FolderCardProps {
//     folder: FolderOption;
//     noteCount: number;
//     childCount?: number;
//     contextLabel?: string;
//     tone?: number;
// }

// export function FolderCard({
//     folder,
//     noteCount,
//     childCount = 0,
//     contextLabel,
//     tone = 0,
// }: FolderCardProps) {
//     const safeTone = ((tone % folderTileTones.length) + folderTileTones.length) % folderTileTones.length;

//     return (
//         <Link
//             href={`/dashboard/folders/${folder.id}`}
//             className={cn(folderTileClassName, folderTileTones[safeTone])}
//         >
//             <span className="flex items-center justify-between">
//                 <Folder size={17} />
//             </span>
//             <strong className="mt-[13px] truncate font-editorial text-[1.34rem] font-normal leading-[1.05] max-[520px]:text-[1.14rem]">
//                 {folder.name}
//             </strong>
//             {contextLabel && (
//                 <span
//                     className="mt-[4px] truncate text-[0.58rem] font-[650] text-[#261e15]/65"
//                     title={contextLabel}
//                 >
//                     {contextLabel}
//                 </span>
//             )}
//             <span className="mt-auto flex min-w-0 items-center justify-between gap-2 pt-3 text-[0.64rem] font-[750]">
//                 <span className="min-w-0 truncate">
//                     {noteCount} note{noteCount === 1 ? "" : "s"}
//                     {childCount > 0 && (
//                         <>
//                             {" "}&middot; {childCount} folder{childCount === 1 ? "" : "s"}
//                         </>
//                     )}
//                 </span>
//                 <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
//             </span>
//         </Link>
//     );
// }

import Link from "next/link";
import { ArrowUpRight, Folder } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";

const folderTileTones = [
    "[--tone:var(--folder-1)]",
    "[--tone:var(--folder-2)]",
    "[--tone:var(--folder-3)]",
    "[--tone:var(--folder-4)]",
] as const;

// Darker shade for the tab and back panel, lighter shade for the front panel
const backToneClassName = "bg-[color-mix(in_srgb,var(--tone)_60%,var(--surface-2))] dark:bg-[color-mix(in_srgb,var(--tone)_28%,var(--surface-2))]";
const frontToneClassName = "bg-[color-mix(in_srgb,var(--tone)_28%,var(--surface-2))] dark:bg-[color-mix(in_srgb,var(--tone)_60%,var(--surface-2))]";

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
            className={cn(
                "group flex min-w-0 flex-col rounded-2xl text-ed-ink!",
                folderTileTones[safeTone],
            )}
        >
            {/* Tab: shows the context label when there is one */}
            <span className="flex h-7 items-end">
                {contextLabel ? (
                    <span
                        className={cn(
                            "max-w-[50%] truncate rounded-t-xl px-4 pb-1 pt-1.5 text-[0.62rem] font-[650] dark:text-foreground/70",
                            backToneClassName,
                        )}
                        title={contextLabel}
                    >
                        {contextLabel}
                    </span>
                ) : (
                    <span className={cn("h-4 w-24 rounded-t-xl", backToneClassName)} />
                )}
            </span>

            <span
                className={cn(
                    "relative flex flex-1 flex-col rounded-b-2xl rounded-tr-2xl pt-3",
                    backToneClassName,
                )}
            >
                {/* Paper that slides up on hover */}
                <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-1.5 h-8 rounded-t-md bg-ed-surface-2 shadow-sm transition-transform duration-200 group-hover:-translate-y-2 group-focus-visible:-translate-y-2 motion-reduce:transition-none"
                />

                <span
                    className={cn(
                        "relative flex min-h-[112px] flex-1 flex-col rounded-2xl p-4 max-[520px]:min-h-[104px] max-[520px]:p-[14px]",
                        frontToneClassName,
                    )}
                >
                    <span className="flex min-w-0 items-center gap-2">
                        <Folder size={17} aria-hidden="true" className="shrink-0" />
                        <strong className="min-w-0 truncate font-editorial text-[1.34rem] font-normal leading-[1.15] max-[520px]:text-[1.14rem]">
                            {folder.name}
                        </strong>
                    </span>

                    <span className="mt-auto flex items-end justify-between gap-2 pt-4 text-[0.64rem] font-[750]">
                        <span className="min-w-0 leading-4 tabular-nums">
                            <span className="block truncate">
                                {noteCount} note{noteCount === 1 ? "" : "s"}
                            </span>
                            {childCount > 0 && (
                                <span className="block truncate">
                                    {childCount} folder{childCount === 1 ? "" : "s"}
                                </span>
                            )}
                        </span>
                        <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
                    </span>
                </span>
            </span>
        </Link>
    );
}
