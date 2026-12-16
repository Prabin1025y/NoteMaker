"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { ChevronDown, FolderPlus,  X } from "lucide-react";
import { useDashboardStore } from "@/Context/DashboardStore";
import { useGetAllFolders } from "@/hooks/custom/useFolders";
import { useCreateNote } from "@/hooks/custom/useNotes";
import type { FolderOption } from "@/types/misc";
import { EditorialWorld } from "./EditorialWorld";
import { getErrorMessage, sortFolders } from "./utils";

const NEW_FOLDER = "__new__";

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
    return (
        folders.find((folder) => folder.name.toLowerCase() === "inbox")?.id ??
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

    const orderedFolders = sortFolders(folders);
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
            <EditorialWorld className="editorial-portal">
                <Dialog.Overlay className="dialog-overlay" />
                <Dialog.Content className="dialog-content dialog-content--note create-note-dialog">
                {/* <div className="create-dialog-tab" aria-hidden="true">
                    <Sparkles size={14} /> Fresh page
                </div> */}
                <div className="dialog-header create-dialog-header">
                    <div>
                        <Dialog.Title className="dialog-title">
                            What are you working on?
                        </Dialog.Title>
                        <Dialog.Description className="dialog-description">
                            Start with as little as you know. You can give the
                            page a better name later.
                        </Dialog.Description>
                    </div>
                    <Dialog.Close asChild>
                        <button
                            className="icon-btn dialog-close"
                            aria-label="Close create note dialog"
                            disabled={loading}
                        >
                            <X size={19} />
                        </button>
                    </Dialog.Close>
                </div>

                <form
                    className="dialog-body create-note-form"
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
                        <label className="label" htmlFor="create-note-title">
                            Title <span className="label-optional">optional</span>
                        </label>
                        <input
                            id="create-note-title"
                            className="field"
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
                            className="label"
                            htmlFor="create-note-description"
                        >
                            Description{" "}
                            <span className="label-optional">optional</span>
                        </label>
                        <textarea
                            id="create-note-description"
                            className="textarea-field max-h-[200px]"
                            value={description}
                            onChange={(event) =>
                                setDescription(event.target.value)
                            }
                            placeholder="One line that will help you recognize this note later..."
                            maxLength={280}
                            rows={6}
                            
                            disabled={loading}
                        />
                        <p className="field-hint field-hint--right">
                            {description.length}/280
                        </p>
                    </div>

                    <div>
                        <label className="label" htmlFor="create-note-folder">
                            Folder
                        </label>
                        <div className="select-wrap">
                            <select
                                id="create-note-folder"
                                className="select-field"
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
                                        {folder.name}
                                    </option>
                                ))}
                                <option value={NEW_FOLDER}>
                                    + Create a new folder...
                                </option>
                            </select>
                            <ChevronDown size={16} aria-hidden="true" />
                        </div>

                        {creatingFolder && (
                            <div className="new-folder-inline">
                                <FolderPlus size={17} aria-hidden="true" />
                                <div className="new-folder-inline-field">
                                    <label
                                        className="sr-only"
                                        htmlFor="create-note-new-folder"
                                    >
                                        New folder name
                                    </label>
                                    <input
                                        id="create-note-new-folder"
                                        className="field"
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
                                    <p id="new-folder-hint" className="field-hint">
                                        {newFolderMissing
                                            ? "Add a folder name to enable Create note."
                                            : "This folder will be created with the note."}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {error && (
                        <p className="inline-alert" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="create-note-footer">
                        <span className="create-shortcut-hint">
                            <span className="kbd">Ctrl</span> +{" "}
                            <span className="kbd">Enter</span> to create
                        </span>
                        <div className="create-note-buttons">
                            <Dialog.Close asChild>
                                <button
                                    type="button"
                                    className="btn btn-ghost"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                            </Dialog.Close>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={!canSubmit}
                            >
                                {loading && (
                                    <span className="spinner" aria-hidden="true" />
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
