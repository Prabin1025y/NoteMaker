"use client";

import { useState, type FormEvent } from "react";
import { Dialog } from "radix-ui";
import {
    Check,
    ChevronRight,
    Folder,
    FolderOpen,
    FolderPen,
    FolderPlus,
    X,
} from "lucide-react";
import { toast } from "sonner";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
    useCreateFolder,
    useGetAllFolders,
    useUpdateFolder,
} from "@/hooks/custom/useFolders";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";
import { EditorialWorld } from "./EditorialWorld";
import {
    buildFolderTree,
    getDescendantIds,
    getFolderPath,
    getErrorMessage,
    type FolderTreeNode,
} from "./utils";

const dialogOverlayClass =
    "fixed inset-0 z-[80] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]";

const dialogContentBase =
    "fixed left-1/2 top-1/2 z-[81] w-[min(560px,calc(100vw-28px))] max-h-[min(780px,calc(100dvh-28px))] overflow-auto rounded-[22px] border border-ed-line bg-ed-surface-2 text-ed-ink shadow-[0_32px_80px_-28px_color-mix(in_srgb,#17120c_48%,transparent)] [transform:translate(-50%,-50%)] animate-[dialog-in_220ms_cubic-bezier(0.2,0.8,0.2,1)]";

const btnBase =
    "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

const btnPrimary =
    "bg-ed-primary text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] enabled:hover:bg-ed-primary-hover";

const btnGhost =
    "bg-transparent text-ed-ink-soft enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink";

const iconBtnBase =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

const spinnerClass =
    "inline-block size-4 shrink-0 rounded-full border-2 border-current border-r-transparent animate-[spin_700ms_linear_infinite]";

const labelClass =
    "mb-[7px] block text-[0.75rem] font-extrabold uppercase tracking-[0.045em] text-ed-ink-soft";

const fieldBase =
    "w-full rounded-xl border border-ed-line-strong bg-ed-surface-2 text-ed-ink transition-[border-color,box-shadow,background-color] duration-[160ms] ease-[ease] placeholder:text-ed-muted placeholder:opacity-[0.82] hover:border-ed-ink-soft focus:border-ed-focus focus:outline-none focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--focus)_18%,transparent)]";

type FolderDialogProps = {
    mode: "create" | "move";
    open: boolean;
    onOpenChange: (open: boolean) => void;
    folder?: FolderOption | null;
    initialParentId?: string | null;
};

function folderLabel(folders: FolderOption[], id: string) {
    return getFolderPath(folders, id) || "Folder";
}

function containsFolder(
    node: FolderTreeNode,
    folderId: string | null,
): boolean {
    if (!folderId) return false;
    if (node.id === folderId) return true;
    return node.children.some((child) => containsFolder(child, folderId));
}

interface DestinationTreeItemProps {
    folder: FolderTreeNode;
    destinationId: string | null;
    onSelect: (folderId: string) => void;
}

function DestinationTreeItem({
    folder,
    destinationId,
    onSelect,
}: DestinationTreeItemProps) {
    const hasChildren = folder.children.length > 0;
    const selected = destinationId === folder.id;
    const [open, setOpen] = useState(() =>
        containsFolder(folder, destinationId),
    );

    return (
        <Collapsible
            open={open}
            onOpenChange={setOpen}
            className="min-w-0"
        >
            <div
                className={cn(
                    "group flex min-h-[38px] min-w-0 items-center rounded-[10px] transition-[background-color,color] duration-150 ease-[ease]",
                    selected
                        ? "[background-color:color-mix(in_srgb,var(--primary)_11%,var(--surface-2))] text-ed-ink"
                        : "text-ed-ink-soft hover:bg-ed-surface-2 hover:text-ed-ink",
                )}
            >
                {hasChildren ? (
                    <CollapsibleTrigger asChild>
                        <button
                            type="button"
                            className="inline-flex size-7 shrink-0 items-center justify-center rounded-[8px] border-0 bg-transparent text-ed-muted transition-colors hover:bg-ed-surface-3 hover:text-ed-ink"
                            aria-label={`${open ? "Collapse" : "Expand"} ${folder.name}`}
                            title={open ? "Collapse folder" : "Expand folder"}
                        >
                            <ChevronRight
                                size={14}
                                aria-hidden="true"
                                className={cn(
                                    "transition-transform duration-150 ease-[ease]",
                                    open && "rotate-90",
                                )}
                            />
                        </button>
                    </CollapsibleTrigger>
                ) : (
                    <span
                        className="size-7 shrink-0"
                        aria-hidden="true"
                    />
                )}

                <button
                    type="button"
                    className="flex min-w-0 flex-1 items-center gap-[8px] bg-transparent px-1 py-[7px] text-left text-[0.75rem] font-[700] outline-none focus-visible:rounded-[8px] focus-visible:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_22%,transparent)]"
                    aria-pressed={selected}
                    onClick={() => onSelect(folder.id)}
                >
                    {hasChildren && open ? (
                        <FolderOpen
                            size={15}
                            aria-hidden="true"
                            className={cn(
                                "shrink-0",
                                selected
                                    ? "text-ed-primary"
                                    : "text-ed-mustard",
                            )}
                        />
                    ) : (
                        <Folder
                            size={15}
                            aria-hidden="true"
                            className={cn(
                                "shrink-0",
                                selected
                                    ? "text-ed-primary"
                                    : "text-ed-mustard",
                            )}
                        />
                    )}
                    <span className="truncate">{folder.name}</span>
                    {selected && (
                        <Check
                            size={14}
                            aria-hidden="true"
                            className="ml-auto shrink-0 text-ed-primary"
                        />
                    )}
                </button>
            </div>

            <CollapsibleContent>
                {hasChildren && (
                    <div className="ml-[15px] grid min-w-0 grid-cols-[minmax(0,1fr)] gap-0.5 border-l border-ed-line pl-[5px]">
                        {folder.children.map((child) => (
                            <DestinationTreeItem
                                key={child.id}
                                folder={child}
                                destinationId={destinationId}
                                onSelect={onSelect}
                            />
                        ))}
                    </div>
                )}
            </CollapsibleContent>
        </Collapsible>
    );
}

interface DestinationTreeProps {
    folders: FolderOption[];
    movingFolder: FolderOption | null;
    destinationId: string | null;
    onSelect: (folderId: string | null) => void;
}

function DestinationTree({
    folders,
    movingFolder,
    destinationId,
    onSelect,
}: DestinationTreeProps) {
    const excludedIds = movingFolder
        ? getDescendantIds(folders, movingFolder.id)
        : new Set<string>();
    if (movingFolder) excludedIds.add(movingFolder.id);

    const selectableFolders = folders.filter(
        (folder) => !excludedIds.has(folder.id),
    );
    const tree = buildFolderTree(selectableFolders);
    const rootSelected = destinationId === null;

    return (
        <div className="overflow-hidden rounded-[16px] border border-ed-line bg-ed-surface">
            <div
                className="max-h-[254px] overflow-y-auto overscroll-contain p-2"
                role="group"
                aria-label="Folder destinations"
            >
                <button
                    type="button"
                    className={cn(
                        "flex min-h-[38px] w-full items-center gap-[8px] rounded-[10px] border-0 px-2 text-left text-[0.75rem] font-[750] transition-[background-color,color] duration-150 ease-[ease]",
                        rootSelected
                            ? "[background-color:color-mix(in_srgb,var(--primary)_11%,var(--surface-2))] text-ed-ink"
                            : "bg-transparent text-ed-ink-soft hover:bg-ed-surface-2 hover:text-ed-ink",
                    )}
                    aria-pressed={rootSelected}
                    onClick={() => onSelect(null)}
                >
                    <span
                        className="inline-flex size-7 shrink-0 items-center justify-center text-ed-muted"
                        aria-hidden="true"
                    >
                        <Folder size={15} />
                    </span>
                    <span className="truncate">Top level</span>
                    {rootSelected && (
                        <Check
                            size={14}
                            aria-hidden="true"
                            className="ml-auto shrink-0 text-ed-primary"
                        />
                    )}
                </button>

                {tree.length > 0 ? (
                    <div className="mt-1 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-0.5">
                        {tree.map((folder) => (
                            <DestinationTreeItem
                                key={folder.id}
                                folder={folder}
                                destinationId={destinationId}
                                onSelect={onSelect}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="m-0 px-2 py-3 text-[0.7rem] leading-[1.5] text-ed-muted">
                        No other folders are available. You can still move this
                        folder to the top level.
                    </p>
                )}
            </div>
        </div>
    );
}

export function FolderDialog({
    mode,
    open,
    onOpenChange,
    folder = null,
    initialParentId = null,
}: FolderDialogProps) {
    const { data: folders = [] } = useGetAllFolders();
    const createFolder = useCreateFolder();
    const updateFolder = useUpdateFolder();
    const [name, setName] = useState(folder?.name ?? "");
    const [destinationId, setDestinationId] = useState<string | null>(
        folder?.parentId ?? null,
    );
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const createParentLabel = initialParentId
        ? folderLabel(folders, initialParentId)
        : "Top level";
    const destinationLabel = destinationId
        ? folderLabel(folders, destinationId)
        : "Top level";
    const canSubmit =
        mode === "create" ? Boolean(name.trim()) : Boolean(folder);

    const close = () => {
        if (!loading) onOpenChange(false);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (loading || !canSubmit) return;

        const trimmedName = name.trim();
        if (mode === "create" && !trimmedName) {
            setError("Add a folder name to continue.");
            return;
        }

        setError(null);
        setLoading(true);
        try {
            if (mode === "create") {
                await createFolder.mutateAsync({
                    name: trimmedName,
                    parentId: initialParentId ?? null,
                });
            } else if (folder) {
                await updateFolder.mutateAsync({
                    id: folder.id,
                    patch: { parentId: destinationId },
                });
                toast.success("Folder moved");
            }
        } catch (reason) {
            setError(
                getErrorMessage(
                    reason,
                    mode === "create"
                        ? "The folder could not be created."
                        : "The folder could not be moved.",
                ),
            );
            setLoading(false);
            return;
        }
        setLoading(false);
        onOpenChange(false);
    };

    return (
        <Dialog.Root
            open={open}
            onOpenChange={(next) => !loading && onOpenChange(next)}
        >
            <Dialog.Portal>
                <EditorialWorld className="bg-transparent">
                    <Dialog.Overlay className={dialogOverlayClass} />
                    <Dialog.Content
                        className={cn(
                            dialogContentBase,
                            "px-7 pb-7 pt-[34px] max-[640px]:px-5 max-[640px]:pb-6 max-[640px]:pt-7",
                        )}
                    >
                        <div className="flex items-start justify-between gap-[18px]">
                            <div>
                                {/* <div className="mb-4 inline-flex size-11 rotate-[-3deg] items-center justify-center rounded-[14px] bg-ed-surface-3 text-ed-primary" aria-hidden="true">
                                    {mode === "create" ? <FolderPlus size={21} /> : <FolderPen size={21} />}
                                </div> */}
                                <Dialog.Title className="m-0 font-editorial text-[clamp(1.9rem,4vw,2.35rem)] font-normal leading-[1.05] tracking-[-0.025em]">
                                    {mode === "create"
                                        ? "Create a new folder"
                                        : "Move folder"}
                                </Dialog.Title>
                                {mode === "move" && (
                                    <Dialog.Description className="mb-0 mt-[9px] text-[0.84rem] leading-[1.55] text-ed-muted">
                                        {folder
                                            ? `Choose where "${folder.name}" should live. Select a folder in the tree, or choose Top level.`
                                            : "Choose a new place in your folder tree."}
                                    </Dialog.Description>
                                )}
                            </div>
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    className={cn(iconBtnBase, "-mr-2.5 -mt-2")}
                                    aria-label="Close folder dialog"
                                    disabled={loading}
                                >
                                    <X size={19} />
                                </button>
                            </Dialog.Close>
                        </div>

                        <form
                            className="mt-[25px] grid gap-[18px]"
                            onSubmit={handleSubmit}
                        >
                            {mode === "create" && (
                                <div>
                                    <label
                                        className={labelClass}
                                        htmlFor="folder-dialog-name"
                                    >
                                        Folder name
                                    </label>
                                    <input
                                        id="folder-dialog-name"
                                        className={cn(
                                            fieldBase,
                                            "h-[46px] px-[14px]",
                                        )}
                                        value={name}
                                        onChange={(event) => {
                                            setName(event.target.value);
                                            setError(null);
                                        }}
                                        placeholder="e.g. Organic chemistry"
                                        maxLength={36}
                                        autoFocus
                                        autoComplete="off"
                                        disabled={loading}
                                        aria-invalid={Boolean(error)}
                                        aria-describedby={
                                            error
                                                ? "folder-dialog-error"
                                                : undefined
                                        }
                                    />
                                </div>
                            )}

                            {mode === "move" && (
                                <div>
                                    <span className={labelClass}>
                                        Destination
                                    </span>
                                    <DestinationTree
                                        folders={folders}
                                        movingFolder={folder}
                                        destinationId={destinationId}
                                        onSelect={(nextDestinationId) => {
                                            setDestinationId(nextDestinationId);
                                            setError(null);
                                        }}
                                    />
                                </div>
                            )}

                            {error && (
                                <p
                                    id="folder-dialog-error"
                                    className="m-0 rounded-[10px] bg-ed-danger-soft px-3 py-[10px] text-[0.8rem] font-[650] leading-[1.45] text-ed-danger"
                                    role="alert"
                                >
                                    {error}
                                </p>
                            )}

                            <div className="mt-[3px] flex justify-end gap-[7px] border-t border-ed-line pt-5 max-[640px]:flex-col-reverse">
                                <button
                                    type="button"
                                    className={cn(
                                        btnBase,
                                        btnGhost,
                                        "max-[640px]:w-full",
                                    )}
                                    disabled={loading}
                                    onClick={close}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className={cn(
                                        btnBase,
                                        btnPrimary,
                                        "max-[640px]:w-full",
                                    )}
                                    disabled={loading || !canSubmit}
                                >
                                    {loading && (
                                        <span
                                            className={spinnerClass}
                                            aria-hidden="true"
                                        />
                                    )}
                                    {loading
                                        ? mode === "create"
                                            ? "Creating..."
                                            : "Moving..."
                                        : mode === "create"
                                          ? "Create folder"
                                          : "Move"}
                                </button>
                            </div>
                        </form>
                    </Dialog.Content>
                </EditorialWorld>
            </Dialog.Portal>
        </Dialog.Root>
    );
}
