"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { signOut, useSession } from "next-auth/react";
import {
    Folder,
    FolderPlus,
    Home,
    LogOut,
    Menu,
    Plus,
    Search,
    Star,
    StickyNote,
    Trash2,
    X,
} from "lucide-react";
import { toast } from "sonner";
import { useDashboardStore } from "@/Context/DashboardStore";
import {
    useCreateFolder,
    useDeleteFolder,
    useGetAllFolders,
} from "@/hooks/custom/useFolders";
import { useGetAllNotes } from "@/hooks/custom/useNotes";
import { cn } from "@/lib/utils";
import type { FolderOption } from "@/types/misc";
import { AppearanceMenu } from "./AppearanceMenu";
import { ConfirmDialog } from "./ConfirmDialog";
import { CreateNoteDialog } from "./CreateNoteDialog";
import { EditorialThemeToggle } from "./EditorialThemeToggle";
import { EditorialWorld } from "./EditorialWorld";
import { Logo } from "./Logo";
import { SiteFooter } from "./SiteFooter";
import { getErrorMessage, sortFolders } from "./utils";

function getInitials(name?: string | null) {
    const parts =
        name
            ?.trim()
            .split(/\s+/)
            .filter(Boolean) ?? [];
    if (parts.length === 0) return "EN";
    return parts
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");
}

interface SidebarContentProps {
    onNavigate?: () => void;
    mobile?: boolean;
}

function SidebarContent({ onNavigate, mobile = false }: SidebarContentProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session } = useSession();
    const { data: notes = [] } = useGetAllNotes();
    const { data: folders = [] } = useGetAllFolders();
    const createFolder = useCreateFolder();
    const deleteFolder = useDeleteFolder();

    const searchQuery = useDashboardStore((state) => state.searchQuery);
    const setSearchQuery = useDashboardStore((state) => state.setSearchQuery);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    const [addingFolder, setAddingFolder] = useState(false);
    const [folderName, setFolderName] = useState("");
    const [folderError, setFolderError] = useState<string | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<FolderOption | null>(null);
    const [deletingFolder, setDeletingFolder] = useState(false);

    const orderedFolders = sortFolders(folders);
    const favoriteCount = notes.filter((note) => note.isFavorite).length;
    const isFavoritesActive =
        pathname === "/dashboard/favorites" || pathname === "/dashboard/favourite";
    const isAllNotesActive = pathname === "/dashboard/notes";

    const folderSegment = pathname.startsWith("/dashboard/folders/")
        ? pathname.split("/")[3]
        : pathname.startsWith("/dashboard/folder/")
          ? pathname.split("/")[3]
          : null;
    const activeFolderId =
        folderSegment && folders.some((folder) => folder.id === decodeURIComponent(folderSegment))
            ? decodeURIComponent(folderSegment)
            : null;

    const closeFolderForm = () => {
        setAddingFolder(false);
        setFolderName("");
        setFolderError(null);
    };

    const handleCreateFolder = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const name = folderName.trim();
        if (!name || createFolder.isPending) return;
        setFolderError(null);
        try {
            await createFolder.mutateAsync({ name });
            closeFolderForm();
        } catch (error) {
            setFolderError(
                getErrorMessage(
                    error,
                    "The folder could not be created. Please try again.",
                ),
            );
        }
    };

    const confirmFolderDelete = async () => {
        if (!deleteTarget) return;
        setDeletingFolder(true);
        try {
            const deletedId = deleteTarget.id;
            const deletedName = deleteTarget.name;
            await deleteFolder.mutateAsync(deletedId);
            setDeleteTarget(null);
            toast.success(`Folder "${deletedName}" deleted`);
            if (activeFolderId === deletedId) {
                onNavigate?.();
                router.push("/dashboard/notes");
            }
        } catch {
            return;
        } finally {
            setDeletingFolder(false);
        }
    };

    const handleLogout = () => {
        onNavigate?.();
        void signOut({ redirectTo: "/" });
    };

    const deleteTargetCount = deleteTarget
        ? notes.filter((note) => note.folderId === deleteTarget.id).length
        : 0;

    return (
        <div className={cn("sidebar-inner", mobile && "sidebar-inner--mobile")}>
            <div className="sidebar-brand-row">
                <Logo href="/dashboard" onClick={onNavigate} />
                {mobile && (
                    <Dialog.Close asChild>
                        <button
                            type="button"
                            className="icon-btn"
                            aria-label="Close sidebar"
                        >
                            <X size={19} />
                        </button>
                    </Dialog.Close>
                )}
            </div>

            <button
                type="button"
                className="btn btn-primary sidebar-new-note"
                onClick={() => {
                    onNavigate?.();
                    setIsCreateModalOpen(true);
                }}
            >
                <Plus size={17} strokeWidth={2.3} /> New note
                {/* <span className="sidebar-new-shortcut" aria-hidden="true">
                    N
                </span> */}
            </button>

            <div className="sidebar-search">
                <Search size={16} aria-hidden="true" />
                <input
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search notes..."
                    aria-label="Search notes by title or description"
                />
                {searchQuery && (
                    <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search input"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            <nav className="sidebar-nav" aria-label="Notes navigation">
                <Link
                    href="/dashboard"
                    className={cn(
                        "sidebar-nav-item",
                        pathname === "/dashboard" && "is-active",
                    )}
                    onClick={onNavigate}
                >
                    <Home size={17} /> <span>Overview</span>
                </Link>
                <Link
                    href="/dashboard/notes"
                    className={cn(
                        "sidebar-nav-item",
                        isAllNotesActive && "is-active",
                    )}
                    onClick={onNavigate}
                >
                    <StickyNote size={17} /> <span>All notes</span>
                    <span className="sidebar-count">{notes.length}</span>
                </Link>
                <Link
                    href="/dashboard/favorites"
                    className={cn(
                        "sidebar-nav-item",
                        isFavoritesActive && "is-active",
                    )}
                    onClick={onNavigate}
                >
                    <Star size={17} /> <span>Favourites</span>
                    <span className="sidebar-count">{favoriteCount}</span>
                </Link>
            </nav>

            <div className="sidebar-folders">
                <div className="sidebar-section-heading">
                    <span>Folders</span>
                    <button
                        type="button"
                        className="sidebar-add-folder"
                        aria-label="Create a new folder"
                        aria-expanded={addingFolder}
                        onClick={() => {
                            if (addingFolder) closeFolderForm();
                            else setAddingFolder(true);
                        }}
                    >
                        {addingFolder ? (
                            <X size={15} />
                        ) : (
                            <FolderPlus size={16} />
                        )}
                        <span>{addingFolder ? "Cancel" : ""}</span>
                    </button>
                </div>

                {addingFolder && (
                    <form className="folder-create-form" onSubmit={handleCreateFolder}>
                        <div className="folder-create-input-wrap">
                            <Folder size={15} aria-hidden="true" />
                            <input
                                value={folderName}
                                onChange={(event) => {
                                    setFolderName(event.target.value);
                                    setFolderError(null);
                                }}
                                onKeyDown={(event) => {
                                    if (event.key === "Escape") {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        closeFolderForm();
                                    }
                                }}
                                placeholder="Folder name"
                                aria-label="New folder name"
                                aria-invalid={Boolean(folderError)}
                                aria-describedby={
                                    folderError ? "folder-create-error" : undefined
                                }
                                maxLength={36}
                                autoFocus
                                disabled={createFolder.isPending}
                            />
                            <button
                                type="submit"
                                disabled={
                                    createFolder.isPending || !folderName.trim()
                                }
                                aria-label="Save folder"
                            >
                                {createFolder.isPending ? (
                                    <span className="spinner" aria-hidden="true" />
                                ) : (
                                    "Save"
                                )}
                            </button>
                        </div>
                        <p className="folder-create-hint">
                            Enter to save &middot; Esc to cancel
                        </p>
                        {folderError && (
                            <p
                                id="folder-create-error"
                                className="field-error"
                                role="alert"
                            >
                                {folderError}
                            </p>
                        )}
                    </form>
                )}

                <div className="sidebar-folder-list">
                    {orderedFolders.map((folder) => {
                        const count = notes.filter(
                            (note) => note.folderId === folder.id,
                        ).length;
                        const active = activeFolderId === folder.id;
                        return (
                            <div
                                className={cn(
                                    "sidebar-folder-row",
                                    active && "is-active",
                                )}
                                key={folder.id}
                            >
                                <Link
                                    href={`/dashboard/folders/${folder.id}`}
                                    className="sidebar-folder-link"
                                    onClick={onNavigate}
                                >
                                    <Folder size={16} />
                                    <span>{folder.name}</span>
                                    <span className="sidebar-count">{count}</span>
                                </Link>
                                <div className="sidebar-folder-actions">
                                    <button
                                        type="button"
                                        aria-label={`Delete folder ${folder.name}`}
                                        title="Delete folder"
                                        onClick={() => setDeleteTarget(folder)}
                                    >
                                        <Trash2 size={13} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                    {orderedFolders.length === 0 && (
                        <p className="sidebar-folders-empty">
                            No shelves yet. Make one for your next subject.
                        </p>
                    )}
                </div>
            </div>

            <div className="sidebar-footer">
                <div className="sidebar-preferences">
                    <EditorialThemeToggle showLabel />
                    <AppearanceMenu />
                </div>
                <div className="sidebar-account">
                    <span className="avatar" aria-hidden="true">
                        {getInitials(session?.user?.name)}
                    </span>
                    <span className="sidebar-account-copy">
                        <strong>{session?.user?.name ?? "Student"}</strong>
                        <small>{session?.user?.email ?? "Signed in with Google"}</small>
                    </span>
                    <button
                        type="button"
                        className="icon-btn sidebar-logout"
                        onClick={handleLogout}
                        aria-label="Log out"
                        title="Log out"
                    >
                        <LogOut size={17} />
                    </button>
                </div>
            </div>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                onOpenChange={(open) => !open && setDeleteTarget(null)}
                title={deleteTarget ? `Delete "${deleteTarget.name}"?` : "Delete folder?"}
                description={
                    deleteTarget
                        ? deleteTargetCount > 0
                            ? `This folder still contains ${deleteTargetCount} note${
                                  deleteTargetCount === 1 ? "" : "s"
                              }. Move or delete ${
                                  deleteTargetCount === 1 ? "it" : "them"
                              } before deleting the folder.`
                            : `The empty folder "${deleteTarget.name}" will be removed. This action cannot be undone.`
                        : ""
                }
                confirmLabel="Delete folder"
                loading={deletingFolder}
                onConfirm={confirmFolderDelete}
            />
        </div>
    );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    return (
        <EditorialWorld>
            <div className="dashboard-shell">
                <aside className="sidebar sidebar--desktop">
                    <SidebarContent key={pathname} />
                </aside>

                <div className="dashboard-mobile-bar">
                    <button
                        type="button"
                        className="icon-btn icon-btn--bordered"
                        aria-label="Open sidebar"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu size={19} />
                    </button>
                    <Logo href="/dashboard" />
                    <button
                        type="button"
                        className="icon-btn icon-btn--bordered dashboard-mobile-add"
                        aria-label="Create a new note"
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        <Plus size={19} />
                    </button>
                </div>

                <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
                    <Dialog.Portal>
                        <EditorialWorld className="editorial-portal">
                            <Dialog.Overlay className="dialog-overlay sidebar-drawer-overlay" />
                            <Dialog.Content className="sidebar-drawer">
                            <Dialog.Title className="sr-only">
                                Notes navigation
                            </Dialog.Title>
                            <Dialog.Description className="sr-only">
                                Search, create, and navigate between your notes and
                                folders.
                            </Dialog.Description>
                            <SidebarContent
                                key={`mobile-${pathname}`}
                                mobile
                                onNavigate={() => setMobileOpen(false)}
                            />
                            </Dialog.Content>
                        </EditorialWorld>
                    </Dialog.Portal>
                </Dialog.Root>

                <main className="dashboard-main">
                    <div className="dashboard-main-content">{children}</div>
                    <SiteFooter />
                </main>
                <CreateNoteDialog />
            </div>
        </EditorialWorld>
    );
}
