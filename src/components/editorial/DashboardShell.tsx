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
import { Skeleton } from "../ui/skeleton";

function getInitials(name?: string | null) {
    const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];
    if (parts.length === 0) return "EN";
    return parts
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");
}

const btnBase =
    "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

const btnPrimary =
    "bg-ed-primary text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] enabled:hover:bg-ed-primary-hover";

const iconBtnBase =
    "inline-flex size-10 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

const spinnerClass =
    "inline-block size-4 shrink-0 rounded-full border-2 border-current border-r-transparent animate-[spin_700ms_linear_infinite]";

const sidebarNavItemBase =
    "group flex min-h-[42px] items-center gap-[10px] rounded-[11px] px-[11px] text-[0.79rem] font-bold transition-[background-color,color] duration-150 ease-[ease]";

const sidebarNavItemInactive =
    "text-ed-ink-soft hover:bg-ed-surface-3 hover:text-ed-ink";

const sidebarNavItemActive = "bg-ed-ink text-ed-bg";

const sidebarCountBase =
    "ml-auto inline-flex h-[22px] min-w-[25px] items-center justify-center rounded-full px-[7px] text-[0.62rem] font-extrabold tabular-nums";

interface SidebarContentProps {
    onNavigate?: () => void;
    mobile?: boolean;
}

function SidebarContent({ onNavigate, mobile = false }: SidebarContentProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session } = useSession();
    const { data: notes = [] } = useGetAllNotes();
    const { data: folders = [], isFetching } = useGetAllFolders();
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
        pathname === "/dashboard/favorites" ||
        pathname === "/dashboard/favourite";
    const isAllNotesActive = pathname === "/dashboard/notes";

    const folderSegment = pathname.startsWith("/dashboard/folders/")
        ? pathname.split("/")[3]
        : pathname.startsWith("/dashboard/folder/")
          ? pathname.split("/")[3]
          : null;
    const activeFolderId =
        folderSegment &&
        folders.some(
            (folder) => folder.id === decodeURIComponent(folderSegment),
        )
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

    const folderActionsBase =
        "flex shrink-0 gap-px pr-[5px] opacity-0 transition-opacity duration-150 ease-[ease] group-hover:opacity-100 group-focus-within:opacity-100";

    return (
        <div
            className={cn(
                "flex h-full w-full min-w-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-4 pb-[14px] pt-5",
                mobile && "px-[15px] pb-[18px] pt-4",
            )}
        >
            <div className="flex min-h-[46px] min-w-0 max-w-full items-center justify-between px-[6px]">
                <Logo
                    href="/dashboard"
                    onClick={onNavigate}
                />
                {mobile && (
                    <Dialog.Close asChild>
                        <button
                            type="button"
                            className={iconBtnBase}
                            aria-label="Close sidebar"
                        >
                            <X size={19} />
                        </button>
                    </Dialog.Close>
                )}
            </div>

            <button
                type="button"
                className={cn(
                    btnBase,
                    btnPrimary,
                    "mt-[19px] w-full min-w-0 max-w-full justify-start px-[17px]",
                )}
                onClick={() => {
                    onNavigate?.();
                    setIsCreateModalOpen(true);
                }}
            >
                <Plus
                    size={17}
                    strokeWidth={2.3}
                />{" "}
                New note
            </button>

            <div className="mt-3 flex h-[43px] min-w-0 max-w-full items-center gap-[9px] rounded-xl border border-ed-line bg-ed-surface-2 px-3 text-ed-muted transition-[border-color,box-shadow] duration-[160ms] ease-[ease] focus-within:border-ed-focus focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--focus)_15%,transparent)]">
                <Search
                    size={16}
                    aria-hidden="true"
                />
                <input
                    className="min-w-0 flex-1 border-0 bg-transparent text-[0.8rem] font-semibold text-ed-ink outline-none placeholder:text-ed-muted placeholder:opacity-[0.86]"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search notes..."
                    aria-label="Search notes by title or description"
                />
                {searchQuery && (
                    <button
                        type="button"
                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-0 bg-ed-surface-3 text-ed-ink-soft"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search input"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            <nav
                className="mt-4 grid min-w-0 max-w-full gap-[3px]"
                aria-label="Notes navigation"
            >
                <Link
                    href="/dashboard"
                    className={cn(
                        sidebarNavItemBase,
                        pathname === "/dashboard"
                            ? sidebarNavItemActive
                            : sidebarNavItemInactive,
                    )}
                    onClick={onNavigate}
                >
                    <Home
                        size={17}
                        className={cn(
                            pathname === "/dashboard"
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    />{" "}
                    <span
                        className={cn(
                            pathname === "/dashboard"
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    >
                        Overview
                    </span>
                </Link>
                <Link
                    href="/dashboard/notes"
                    className={cn(
                        sidebarNavItemBase,
                        isAllNotesActive
                            ? sidebarNavItemActive
                            : sidebarNavItemInactive,
                    )}
                    onClick={onNavigate}
                >
                    <StickyNote
                        size={17}
                        className={cn(
                            isAllNotesActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    />{" "}
                    <span
                        className={cn(
                            isAllNotesActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    >
                        All notes
                    </span>
                    <span
                        className={cn(
                            sidebarCountBase,
                            isAllNotesActive
                                ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
                                : "bg-ed-surface-3 text-ed-muted",
                        )}
                    >
                        {notes.length}
                    </span>
                </Link>
                <Link
                    href="/dashboard/favorites"
                    className={cn(
                        sidebarNavItemBase,
                        isFavoritesActive
                            ? sidebarNavItemActive
                            : sidebarNavItemInactive,
                    )}
                    onClick={onNavigate}
                >
                    <Star
                        size={17}
                        className={cn(
                            isFavoritesActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    />{" "}
                    <span
                        className={cn(
                            isFavoritesActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    >
                        Favourites
                    </span>
                    <span
                        className={cn(
                            sidebarCountBase,
                            isFavoritesActive
                                ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
                                : "bg-ed-surface-3 text-ed-muted",
                        )}
                    >
                        {favoriteCount}
                    </span>
                </Link>
            </nav>

            <div className="mt-[23px] min-w-0 max-w-full">
                <div className="flex items-center justify-between px-2 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                    <span>Folders</span>
                    <button
                        type="button"
                        className="inline-flex h-7 items-center gap-[5px] rounded-full border-0 bg-transparent px-2 text-[0.62rem] font-extrabold normal-case tracking-normal text-ed-ink-soft transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-3 hover:text-ed-ink"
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
                    <form
                        className="mx-[3px] mb-1 mt-[9px] rounded-xl border border-ed-line bg-ed-surface-2 p-[9px] animate-[rise-in_180ms_ease-out]"
                        onSubmit={handleCreateFolder}
                    >
                        <div className="flex h-[38px] items-center gap-[7px] rounded-[9px] border border-ed-line-strong bg-ed-surface pl-[9px] text-ed-muted focus-within:border-ed-focus focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_14%,transparent)]">
                            <Folder
                                size={15}
                                aria-hidden="true"
                            />
                            <input
                                className="min-w-0 flex-1 border-0 bg-transparent text-[0.75rem] font-[650] text-ed-ink outline-none"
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
                                    folderError
                                        ? "folder-create-error"
                                        : undefined
                                }
                                maxLength={36}
                                autoFocus
                                disabled={createFolder.isPending}
                            />
                            <button
                                type="submit"
                                className="h-full rounded-r-lg border-0 bg-ed-ink px-[10px] text-[0.66rem] font-extrabold text-ed-bg disabled:opacity-40"
                                disabled={
                                    createFolder.isPending || !folderName.trim()
                                }
                                aria-label="Save folder"
                            >
                                {createFolder.isPending ? (
                                    <span
                                        className={spinnerClass}
                                        aria-hidden="true"
                                    />
                                ) : (
                                    "Save"
                                )}
                            </button>
                        </div>
                        <p className="mx-0.5 mb-0 mt-[6px] text-[0.6rem] font-semibold text-ed-muted">
                            Enter to save &middot; Esc to cancel
                        </p>
                        {folderError && (
                            <p
                                id="folder-create-error"
                                className="mx-0.5 mb-0 mt-[6px] text-[0.67rem] font-[650] text-ed-danger"
                                role="alert"
                            >
                                {folderError}
                            </p>
                        )}
                    </form>
                )}

                <div className="mt-[7px] grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-0.5">
                    {isFetching
                        ? Array.from({ length: 5 }).map((_, i) => (
                              <Skeleton
                                  key={i}
                                  className="flex min-h-[38px] opacity-85 bg-ed-surface-3 items-center gap-2 rounded-[10px] px-[11px] py-2"
                              >
                                  <Skeleton className="bg-foreground/40 size-4 shrink-0 rounded-sm" />
                                  <Skeleton
                                      className="bg-foreground/40 h-3 rounded"
                                      style={{
                                          width: `${70 + (i % 3) * 20}px`,
                                      }}
                                  />
                                  <Skeleton className="bg-foreground/40 ml-auto h-5 w-[11px] rounded-sm" />
                                  {/* <Skeleton className="bg-foreground/40 size-[27px] rounded-[7px]" /> */}
                              </Skeleton>
                          ))
                        : orderedFolders.map((folder) => {
                              const count = notes.filter(
                                  (note) => note.folderId === folder.id,
                              ).length;
                              const active = activeFolderId === folder.id;
                              return (
                                  <div
                                      className={cn(
                                          "group flex min-h-[38px] min-w-0 max-w-full items-center rounded-[10px] transition-[background-color] duration-150 ease-[ease]",
                                          active
                                              ? "[background-color:color-mix(in_srgb,var(--primary)_11%,var(--surface-2))]"
                                              : "hover:bg-ed-surface-3 focus-within:bg-ed-surface-3",
                                      )}
                                      key={folder.id}
                                  >
                                      <Link
                                          href={`/dashboard/folders/${folder.id}`}
                                          className={cn(
                                              "flex min-w-0 flex-1 items-center gap-2 py-2 pl-[11px] pr-[5px] text-[0.75rem]",
                                              active
                                                  ? "font-extrabold text-ed-ink"
                                                  : "font-[650] text-ed-ink-soft",
                                          )}
                                          onClick={onNavigate}
                                      >
                                          <Folder
                                              size={16}
                                              className={cn(
                                                  "shrink-0",
                                                  active
                                                      ? "text-ed-primary"
                                                      : "text-ed-mustard",
                                              )}
                                          />
                                          <span
                                              className={cn(
                                                  "truncate",
                                                  active
                                                      ? "text-ed-ink"
                                                      : "text-ed-ink-soft",
                                              )}
                                          >
                                              {folder.name}
                                          </span>
                                          <span className="ml-auto inline-flex h-5 min-w-[21px] items-center justify-center rounded-full bg-transparent px-[5px] text-[0.62rem] font-extrabold tabular-nums text-ed-muted">
                                              {count}
                                          </span>
                                      </Link>
                                      <div
                                          className={cn(
                                              folderActionsBase,
                                              mobile && "opacity-100",
                                          )}
                                      >
                                          <button
                                              type="button"
                                              className="inline-flex size-[27px] items-center justify-center rounded-[7px] border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-[140ms] ease-[ease] hover:bg-ed-surface-2 hover:text-ed-ink"
                                              aria-label={`Delete folder ${folder.name}`}
                                              title="Delete folder"
                                              onClick={() =>
                                                  setDeleteTarget(folder)
                                              }
                                          >
                                              <Trash2 size={13} />
                                          </button>
                                      </div>
                                  </div>
                              );
                          })}
                    {orderedFolders.length === 0 && !isFetching && (
                        <p className="mx-2 mb-0 mt-2 text-[0.7rem] leading-[1.5] text-ed-muted">
                            No shelves yet. Make one for your next subject.
                        </p>
                    )}
                </div>
            </div>

            <div className="mt-auto w-full min-w-0 max-w-full border-t border-ed-line pt-[13px]">
                <div className="grid grid-cols-2 gap-[7px]">
                    <EditorialThemeToggle showLabel />
                    <AppearanceMenu />
                </div>
                <div className="mt-[10px] flex items-center gap-[9px] rounded-xl px-1 pb-0.5 pt-2">
                    <span
                        className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-full bg-ed-primary text-[0.66rem] font-extrabold tracking-[0.02em] text-ed-on-primary"
                        aria-hidden="true"
                    >
                        {getInitials(session?.user?.name)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col leading-[1.3]">
                        <strong className="truncate text-[0.73rem] font-extrabold">
                            {session?.user?.name ?? "Student"}
                        </strong>
                        <small className="truncate text-[0.6rem] text-ed-muted">
                            {session?.user?.email ?? "Signed in with Google"}
                        </small>
                    </span>
                    <button
                        type="button"
                        className={cn(
                            iconBtnBase,
                            "enabled:hover:bg-ed-danger-soft enabled:hover:text-ed-danger",
                        )}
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
                title={
                    deleteTarget
                        ? `Delete "${deleteTarget.name}"?`
                        : "Delete folder?"
                }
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
            <div className="flex h-[100dvh] min-h-0 overflow-hidden bg-ed-bg max-[980px]:block max-[980px]:h-auto max-[980px]:min-h-[100dvh] max-[980px]:overflow-visible">
                <aside className="sticky top-0 h-[100dvh] w-[278px] flex-[0_0_278px] overflow-hidden border-r border-ed-line bg-ed-surface max-[980px]:hidden">
                    <SidebarContent key={pathname} />
                </aside>

                <div className="sticky top-0 z-40 hidden h-16 items-center justify-between border-b border-ed-line [background-color:color-mix(in_srgb,var(--bg)_96%,transparent)] px-[15px] max-[980px]:flex">
                    <button
                        type="button"
                        className={cn(
                            iconBtnBase,
                            "border border-ed-line bg-ed-surface-2",
                        )}
                        aria-label="Open sidebar"
                        onClick={() => setMobileOpen(true)}
                    >
                        <Menu size={19} />
                    </button>
                    <Logo href="/dashboard" />
                    <button
                        type="button"
                        className={cn(
                            iconBtnBase,
                            "border border-ed-line bg-ed-surface-2",
                        )}
                        aria-label="Create a new note"
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        <Plus size={19} />
                    </button>
                </div>

                <Dialog.Root
                    open={mobileOpen}
                    onOpenChange={setMobileOpen}
                >
                    <Dialog.Portal>
                        <EditorialWorld className="bg-transparent">
                            <Dialog.Overlay className="fixed inset-0 z-[70] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]" />
                            <Dialog.Content className="fixed bottom-0 left-0 top-0 z-[71] w-[min(326px,89vw)] border-r border-ed-line bg-ed-surface shadow-[22px_0_60px_-36px_rgba(20,15,9,0.55)] outline-none animate-[drawer-in_240ms_cubic-bezier(0.2,0.8,0.2,1)]">
                                <Dialog.Title className="sr-only">
                                    Notes navigation
                                </Dialog.Title>
                                <Dialog.Description className="sr-only">
                                    Search, create, and navigate between your
                                    notes and folders.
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

                <main className="flex h-full min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-gutter:stable] max-[980px]:h-auto max-[980px]:overflow-visible">
                    <div className="min-w-0 flex-[1_0_auto] max-[980px]:flex-[0_0_auto]">
                        {children}
                    </div>
                    <SiteFooter />
                </main>
                <CreateNoteDialog />
            </div>
        </EditorialWorld>
    );
}
