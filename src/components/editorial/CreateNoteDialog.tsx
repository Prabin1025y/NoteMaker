"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { ChevronDown, FolderPlus, X } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useCreateNote } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";
import { EditorialWorld } from "./EditorialWorld";
import { getErrorMessage, getFolderPath, sortFoldersByPath } from "./utils";

const NEW_FOLDER = "__new__";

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

const labelOptionalClass =
    "ml-1 text-[0.64rem] font-[650] normal-case tracking-normal text-ed-muted";

const fieldBase =
    "w-full rounded-xl border border-ed-line-strong bg-ed-surface-2 text-ed-ink transition-[border-color,box-shadow,background-color] duration-[160ms] ease-[ease] placeholder:text-ed-muted placeholder:opacity-[0.82] hover:border-ed-ink-soft focus:border-ed-focus focus:outline-none focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--focus)_18%,transparent)]";

const fieldHintClass =
    "mx-[1px] mb-0 mt-[6px] text-[0.67rem] font-[550] text-ed-muted";

const kbdClass =
    "inline-flex h-[22px] items-center rounded-md border border-ed-line bg-ed-surface-3 px-[6px] text-[0.65rem] font-extrabold tracking-[0.02em] text-ed-muted";

function getInitialFolderChoice(folders: FolderOption[], pathname: string) {
    const folderSegment = pathname.startsWith("/dashboard/folders/")
        ? pathname.split("/")[3]
        : pathname.startsWith("/dashboard/folder/")
          ? pathname.split("/")[3]
          : null;
    const pathFolderId = folderSegment
        ? decodeURIComponent(folderSegment)
        : null;

    if (pathFolderId && folders.some((folder) => folder.id === pathFolderId)) {
        return pathFolderId;
    }
    const rootFolders = folders.filter((folder) => !folder.parentId);
    return (
        rootFolders.find((folder) => folder.name.toLowerCase() === "inbox")?.id ??
        rootFolders[0]?.id ??
        folders[0]?.id ??
        NEW_FOLDER
    );
}

interface CreateNoteDialogContentProps {
    pathname: string;
    onClose: () => void;
    onLoadingChange: (loading: boolean) => void;
}

function CreateNoteDialogContent({
    pathname,
    onClose,
    onLoadingChange,
}: CreateNoteDialogContentProps) {
    const router = useRouter();
    const { data: folders = [] } = useGetAllFolders();
    const createNote = useCreateNote();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [folderChoice, setFolderChoice] = useState(() =>
        getInitialFolderChoice(folders, pathname),
    );
    const folderChoiceTouched = useRef(false);
    const [newFolderName, setNewFolderName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const orderedFolders = sortFoldersByPath(folders);
    const creatingFolder = folderChoice === NEW_FOLDER;
    const newFolderMissing = creatingFolder && !newFolderName.trim();
    const canSubmit = !loading && !newFolderMissing;

    useEffect(() => {
        if (!folderChoiceTouched.current) {
            setFolderChoice(getInitialFolderChoice(folders, pathname));
        }
    }, [folders, pathname]);

    const updateLoading = (nextLoading: boolean) => {
        setLoading(nextLoading);
        onLoadingChange(nextLoading);
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canSubmit) return;
        updateLoading(true);
        setError(null);

        try {
            const trimmedFolderName = newFolderName.trim();
            const note = await createNote.mutateAsync({
                title: title.trim() || "Untitled",
                description: description.trim(),
                folderOptions: creatingFolder
                    ? { isNewFolder: true, folderName: trimmedFolderName }
                    : { isNewFolder: false, folderId: folderChoice },
            });
            updateLoading(false);
            onClose();
            router.push(`/note/${note.noteId}`);
        } catch (reason) {
            setError(
                getErrorMessage(
                    reason,
                    "The note could not be created. Your draft is still here - please try again.",
                ),
            );
            updateLoading(false);
        }
    };

    return (
        <Dialog.Portal>
            <EditorialWorld className="bg-transparent">
                <Dialog.Overlay className={dialogOverlayClass} />
                <Dialog.Content
                    className={cn(
                        dialogContentBase,
                        "w-[min(620px,calc(100vw-28px))] mt-[14px] overflow-visible max-[640px]:mt-0 max-[640px]:overflow-auto",
                    )}
                >
                    <div className="flex items-start justify-between gap-[18px] px-7 pb-0 pt-[38px] max-[640px]:px-5">
                        <div>
                            <Dialog.Title className="m-0 font-editorial text-[clamp(1.9rem,4vw,2.45rem)] font-normal leading-[1.05] tracking-[-0.025em]">
                                What are you working on?
                            </Dialog.Title>
                            <Dialog.Description className="mb-0 mt-[9px] text-[0.86rem] leading-[1.55] text-ed-muted">
                                Start with as little as you know. You can give the
                                page a better name later.
                            </Dialog.Description>
                        </div>
                        <Dialog.Close asChild>
                            <button
                                className={cn(iconBtnBase, "-mr-2.5 -mt-2")}
                                aria-label="Close create note dialog"
                                disabled={loading}
                            >
                                <X size={19} />
                            </button>
                        </Dialog.Close>
                    </div>

                    <form
                        className="grid gap-[19px] px-7 pb-7 pt-[21px] max-[640px]:px-5 max-[640px]:pb-6"
                        onSubmit={handleSubmit}
                        onKeyDown={(event) => {
                            if (
                                (event.ctrlKey || event.metaKey) &&
                                event.key === "Enter"
                            ) {
                                event.preventDefault();
                                event.currentTarget.requestSubmit();
                            }
                        }}
                    >
                        <div>
                            <label className={labelClass} htmlFor="create-note-title">
                                Title{" "}
                                <span className={labelOptionalClass}>optional</span>
                            </label>
                            <input
                                id="create-note-title"
                                className={cn(fieldBase, "h-[46px] px-[14px]")}
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                placeholder="e.g. The spacing effect, in my own words"
                                autoFocus
                                autoComplete="off"
                                disabled={loading}
                            />
                        </div>

                        <div>
                            <label
                                className={labelClass}
                                htmlFor="create-note-description"
                            >
                                Description{" "}
                                <span className={labelOptionalClass}>optional</span>
                            </label>
                            <textarea
                                id="create-note-description"
                                className={cn(
                                    fieldBase,
                                    "max-h-[200px] min-h-[104px] resize-y px-[14px] py-3 leading-[1.55]",
                                )}
                                value={description}
                                onChange={(event) =>
                                    setDescription(event.target.value)
                                }
                                placeholder="One line that will help you recognize this note later..."
                                maxLength={280}
                                rows={6}
                                disabled={loading}
                            />
                            <p className="m-0 h-0 p-0 text-right text-[0.67rem] font-[550] text-ed-muted">
                                {description.length}/280
                            </p>
                        </div>

                        <div>
                            <label className={labelClass} htmlFor="create-note-folder">
                                Folder
                            </label>
                            <div className="relative">
                                <select
                                    id="create-note-folder"
                                    className={cn(
                                        fieldBase,
                                        "h-[46px] appearance-none pl-[14px] pr-[42px]",
                                    )}
                                    value={folderChoice}
                                    onChange={(event) => {
                                        folderChoiceTouched.current = true;
                                        setFolderChoice(event.target.value);
                                        setError(null);
                                    }}
                                    disabled={loading}
                                >
                                    {orderedFolders.map((folder) => (
                                        <option key={folder.id} value={folder.id}>
                                            {getFolderPath(folders, folder.id) || folder.name}
                                        </option>
                                    ))}
                                    <option value={NEW_FOLDER}>
                                        + Create a new folder...
                                    </option>
                                </select>
                                <ChevronDown
                                    size={16}
                                    aria-hidden="true"
                                    className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2 text-ed-muted"
                                />
                            </div>

                            {creatingFolder && (
                                <div className="mt-[10px] flex items-start gap-[10px] rounded-xl border border-dashed border-ed-line-strong bg-ed-surface p-3 animate-[rise-in_180ms_ease-out]">
                                    <FolderPlus
                                        size={17}
                                        aria-hidden="true"
                                        className="mt-[13px] shrink-0 text-ed-primary"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <label
                                            className="sr-only"
                                            htmlFor="create-note-new-folder"
                                        >
                                            New folder name
                                        </label>
                                        <input
                                            id="create-note-new-folder"
                                            className={cn(fieldBase, "h-[42px] px-[14px]")}
                                            value={newFolderName}
                                            onChange={(event) => {
                                                setNewFolderName(event.target.value);
                                                setError(null);
                                            }}
                                            placeholder="Name your new folder"
                                            maxLength={36}
                                            autoFocus
                                            autoComplete="off"
                                            disabled={loading}
                                            aria-invalid={newFolderMissing}
                                            aria-describedby="new-folder-hint"
                                        />
                                        <p id="new-folder-hint" className={fieldHintClass}>
                                            {newFolderMissing
                                                ? "Add a folder name to enable Create note."
                                                : "This folder will be created with the note."}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {error && (
                            <p
                                className="mb-0 mt-[14px] rounded-[10px] bg-ed-danger-soft px-3 py-[10px] text-[0.8rem] font-[650] leading-[1.45] text-ed-danger"
                                role="alert"
                            >
                                {error}
                            </p>
                        )}

                        <div className="mt-[3px] flex items-center justify-between gap-[14px] border-t border-ed-line pt-5 max-[640px]:flex-col max-[640px]:items-stretch">
                            <span className="inline-flex items-center gap-1 whitespace-nowrap text-[0.66rem] font-[650] text-ed-muted">
                                <span className={kbdClass}>Ctrl</span> +{" "}
                                <span className={kbdClass}>Enter</span> to create
                            </span>
                            <div className="flex gap-[7px] max-[640px]:grid max-[640px]:grid-cols-[0.8fr_1.2fr]">
                                <Dialog.Close asChild>
                                    <button
                                        type="button"
                                        className={cn(btnBase, btnGhost)}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>
                                </Dialog.Close>
                                <button
                                    type="submit"
                                    className={cn(btnBase, btnPrimary)}
                                    disabled={!canSubmit}
                                >
                                    {loading && (
                                        <span className={spinnerClass} aria-hidden="true" />
                                    )}
                                    {loading ? "Creating..." : "Create note"}
                                </button>
                            </div>
                        </div>
                    </form>
                </Dialog.Content>
            </EditorialWorld>
        </Dialog.Portal>
    );
}

export function CreateNoteDialog() {
    const open = useDashboardStore((state) => state.isCreateModalOpen);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );
    const pathname = usePathname();
    const [loading, setLoading] = useState(false);

    const close = () => setIsCreateModalOpen(false);
    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen && !loading) close();
    };

    return (
        <Dialog.Root open={open} onOpenChange={handleOpenChange}>
            {open && (
                <CreateNoteDialogContent
                    pathname={pathname}
                    onClose={close}
                    onLoadingChange={setLoading}
                />
            )}
        </Dialog.Root>
    );
}
