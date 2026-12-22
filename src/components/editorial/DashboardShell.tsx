// "use client";

// import { useEffect, useState, type FormEvent } from "react";
// import Link from "next/link";
// import { usePathname, useRouter } from "next/navigation";
// import { Dialog } from "radix-ui";
// import { signOut, useSession } from "next-auth/react";
// import {
//     ChevronRight,
//     EllipsisVertical,
//     Folder,
//     FolderInput,
//     FolderPlus,
//     Home,
//     LogOut,
//     Menu,
//     Plus,
//     Search,
//     Star,
//     StickyNote,
//     Trash2,
//     X,
// } from "lucide-react";
// import { toast } from "sonner";
// import { useDashboardStore } from "@/Context/DashboardStore";
// import {
//     useCreateFolder,
//     useDeleteFolder,
//     useGetAllFolders,
// } from "@/hooks/custom/useFolders";
// import { useGetAllNotes } from "@/hooks/custom/useNotes";
// import { cn } from "@/lib/utils";
// import type { FolderOption } from "@/types/misc";
// import {
//     Collapsible,
//     CollapsibleContent,
//     CollapsibleTrigger,
// } from "@/components/ui/collapsible";
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuSeparator,
//     DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { AppearanceMenu } from "./AppearanceMenu";
// import { ConfirmDialog } from "./ConfirmDialog";
// import { CreateNoteDialog } from "./CreateNoteDialog";
// import { FolderDialog } from "./FolderDialog";
// import { EditorialThemeToggle } from "./EditorialThemeToggle";
// import { EditorialWorld } from "./EditorialWorld";
// import { Logo } from "./Logo";
// import { SearchDialog } from "./SearchDialog";
// import { SiteFooter } from "./SiteFooter";
// import {
//     buildFolderTree,
//     getErrorMessage,
//     sortFolders,
//     type FolderTreeNode,
// } from "./utils";
// import { Skeleton } from "../ui/skeleton";

// function getInitials(name?: string | null) {
//     const parts = name?.trim().split(/\s+/).filter(Boolean) ?? [];
//     if (parts.length === 0) return "EN";
//     return parts
//         .slice(0, 2)
//         .map((part) => part[0]?.toUpperCase() ?? "")
//         .join("");
// }

// const btnBase =
//     "inline-flex min-h-11 items-center justify-center gap-[9px] rounded-full border border-transparent px-5 text-[0.875rem] font-[750] leading-none tracking-[-0.01em] transition-[transform,background-color,border-color,color,box-shadow] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] enabled:hover:-translate-y-px enabled:active:translate-y-0 disabled:opacity-[0.48]";

// const btnPrimary =
//     "bg-ed-primary text-ed-on-primary shadow-[0_10px_24px_-18px_color-mix(in_srgb,var(--primary)_80%,transparent)] enabled:hover:bg-ed-primary-hover";

// const iconBtnBase =
//     "inline-flex size-10 shrink-0 items-center justify-center rounded-full border-0 bg-transparent text-ed-ink-soft transition-[background-color,color,transform] duration-[160ms] ease-[ease] enabled:hover:bg-ed-surface-3 enabled:hover:text-ed-ink enabled:active:scale-[0.94] disabled:opacity-[0.45]";

// const spinnerClass =
//     "inline-block size-4 shrink-0 rounded-full border-2 border-current border-r-transparent animate-[spin_700ms_linear_infinite]";

// const sidebarNavItemBase =
//     "group flex min-h-[42px] items-center gap-[10px] rounded-[11px] px-[11px] text-[0.79rem] font-bold transition-[background-color,color] duration-150 ease-[ease]";

// const sidebarNavItemInactive =
//     "text-ed-ink-soft hover:bg-ed-surface-3 hover:text-ed-ink";

// const sidebarNavItemActive = "bg-ed-ink text-ed-bg";

// const sidebarCountBase =
//     "ml-auto inline-flex h-[22px] min-w-[25px] items-center justify-center rounded-full px-[7px] text-[0.62rem] font-extrabold tabular-nums";

// const folderMenuItemClass =
//     "min-h-[38px] gap-[9px] rounded-[9px] px-[9px] text-[0.72rem] font-[700] text-ed-ink-soft focus:bg-ed-surface-3 focus:text-ed-ink";

// const folderDangerMenuItemClass = cn(
//     folderMenuItemClass,
//     "data-[variant=destructive]:text-ed-danger data-[variant=destructive]:focus:bg-ed-danger-soft data-[variant=destructive]:focus:text-ed-danger",
// );

// interface SidebarContentProps {
//     onNavigate?: () => void;
//     mobile?: boolean;
// }

// function SidebarContent({ onNavigate, mobile = false }: SidebarContentProps) {
//     const router = useRouter();
//     const pathname = usePathname();
//     const { data: session } = useSession();
//     const { data: notes = [] } = useGetAllNotes();
//     const {
//         data: folders = [],
//         isLoading: foldersLoading,
//         isFetching,
//     } = useGetAllFolders();
//     const createFolder = useCreateFolder();
//     const deleteFolder = useDeleteFolder();

//     const setIsSearchOpen = useDashboardStore((state) => state.setIsSearchOpen);
//     const setIsCreateModalOpen = useDashboardStore(
//         (state) => state.setIsCreateModalOpen,
//     );
//     const [childAddingId, setChildAddingId] = useState<string | null>(null);
//     const [childFolderName, setChildFolderName] = useState("");
//     const [childFolderError, setChildFolderError] = useState<string | null>(
//         null,
//     );
//     const [deleteTarget, setDeleteTarget] = useState<FolderOption | null>(null);
//     const [deletingFolder, setDeletingFolder] = useState(false);
//     const [folderDialogOpen, setFolderDialogOpen] = useState(false);
//     const [movingFolder, setMovingFolder] = useState<FolderOption | null>(null);

//     const openSearch = () => {
//         if (mobile) {
//             onNavigate?.();
//             window.setTimeout(() => setIsSearchOpen(true), 0);
//             return;
//         }
//         setIsSearchOpen(true);
//     };

//     const orderedFolders = sortFolders(folders);
//     const folderTree = buildFolderTree(folders);
//     const topLevelFoldersCount = folders.filter((f) => !f.parentId).length;
//     const favoriteCount = notes.filter((note) => note.isFavorite).length;
//     const isFavoritesActive =
//         pathname === "/dashboard/favorites" ||
//         pathname === "/dashboard/favourite";
//     const isAllNotesActive = pathname === "/dashboard/notes";
//     const isFoldersActive = pathname === "/dashboard/folders";

//     const folderSegment = pathname.startsWith("/dashboard/folders/")
//         ? pathname.split("/")[3]
//         : pathname.startsWith("/dashboard/folder/")
//           ? pathname.split("/")[3]
//           : null;
//     const activeFolderId =
//         folderSegment &&
//         folders.some(
//             (folder) => folder.id === decodeURIComponent(folderSegment),
//         )
//             ? decodeURIComponent(folderSegment)
//             : null;

//     const closeChildFolderForm = () => {
//         setChildAddingId(null);
//         setChildFolderName("");
//         setChildFolderError(null);
//     };

//     const handleCreateChildFolder = async (
//         event: FormEvent<HTMLFormElement>,
//         parentId: string,
//     ) => {
//         event.preventDefault();
//         const name = childFolderName.trim();
//         if (!name || createFolder.isPending) return;
//         setChildFolderError(null);
//         try {
//             await createFolder.mutateAsync({ name, parentId });
//             closeChildFolderForm();
//         } catch (error) {
//             setChildFolderError(
//                 getErrorMessage(
//                     error,
//                     "The folder could not be created. Please try again.",
//                 ),
//             );
//         }
//     };

//     const confirmFolderDelete = async () => {
//         if (!deleteTarget) return;
//         setDeletingFolder(true);
//         try {
//             const deletedId = deleteTarget.id;
//             const deletedName = deleteTarget.name;
//             await deleteFolder.mutateAsync(deletedId);
//             setDeleteTarget(null);
//             toast.success(`Folder "${deletedName}" deleted`);
//             if (activeFolderId === deletedId) {
//                 onNavigate?.();
//                 router.push("/dashboard/folders");
//             }
//         } catch {
//             return;
//         } finally {
//             setDeletingFolder(false);
//         }
//     };

//     const handleLogout = () => {
//         onNavigate?.();
//         void signOut({ redirectTo: "/" });
//     };

//     const deleteTargetCount = deleteTarget
//         ? notes.filter((note) => note.folderId === deleteTarget.id).length
//         : 0;
//     const deleteTargetChildren = deleteTarget
//         ? folders.filter((folder) => folder.parentId === deleteTarget.id).length
//         : 0;

//     return (
//         <div
//             className={cn(
//                 "flex h-full w-full min-w-0 flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-4 pb-[14px] pt-5",
//                 mobile && "px-[15px] pb-[18px] pt-4",
//             )}
//         >
//             <div className="flex min-h-[46px] min-w-0 max-w-full items-center justify-between px-[6px]">
//                 <Logo
//                     href="/dashboard"
//                     onClick={onNavigate}
//                 />
//                 {mobile && (
//                     <Dialog.Close asChild>
//                         <button
//                             type="button"
//                             className={iconBtnBase}
//                             aria-label="Close sidebar"
//                         >
//                             <X size={19} />
//                         </button>
//                     </Dialog.Close>
//                 )}
//             </div>

//             <div className="flex gap-2">
//                 <button
//                     type="button"
//                     className={cn(
//                         btnBase,
//                         btnPrimary,
//                         "mt-[19px] w-full min-w-0 max-w-full justify-start px-[17px]",
//                     )}
//                     onClick={() => {
//                         onNavigate?.();
//                         setIsCreateModalOpen(true);
//                     }}
//                 >
//                     <Plus
//                         size={17}
//                         strokeWidth={2.3}
//                     />{" "}
//                     New note
//                 </button>
//                 <button
//                     onClick={openSearch}
//                     aria-label="Search notes (Ctrl+K)"
//                     aria-haspopup="dialog"
//                     title="Search (ctrl + k)"
//                     className="p-2 grid place-items-center rounded-full aspect-square mt-[19px] hover:border hover:border-ed-line bg-ed-surface-2"
//                 >
//                     <Search
//                         size={16}
//                         aria-hidden="true"
//                     />
//                 </button>
//             </div>

//             <nav
//                 className="mt-4 grid min-w-0 max-w-full gap-[3px]"
//                 aria-label="Notes navigation"
//             >
//                 <Link
//                     href="/dashboard"
//                     className={cn(
//                         sidebarNavItemBase,
//                         pathname === "/dashboard"
//                             ? sidebarNavItemActive
//                             : sidebarNavItemInactive,
//                     )}
//                     onClick={onNavigate}
//                 >
//                     <Home
//                         size={17}
//                         className={cn(
//                             pathname === "/dashboard"
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     />{" "}
//                     <span
//                         className={cn(
//                             pathname === "/dashboard"
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     >
//                         Overview
//                     </span>
//                 </Link>
//                 <Link
//                     href="/dashboard/notes"
//                     className={cn(
//                         sidebarNavItemBase,
//                         isAllNotesActive
//                             ? sidebarNavItemActive
//                             : sidebarNavItemInactive,
//                     )}
//                     onClick={onNavigate}
//                 >
//                     <StickyNote
//                         size={17}
//                         className={cn(
//                             isAllNotesActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     />{" "}
//                     <span
//                         className={cn(
//                             isAllNotesActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     >
//                         All notes
//                     </span>
//                     <span
//                         className={cn(
//                             sidebarCountBase,
//                             isAllNotesActive
//                                 ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
//                                 : "bg-ed-surface-3 text-ed-muted",
//                         )}
//                     >
//                         {notes.length}
//                     </span>
//                 </Link>
//                 <Link
//                     href="/dashboard/favorites"
//                     className={cn(
//                         sidebarNavItemBase,
//                         isFavoritesActive
//                             ? sidebarNavItemActive
//                             : sidebarNavItemInactive,
//                     )}
//                     onClick={onNavigate}
//                 >
//                     <Star
//                         size={17}
//                         className={cn(
//                             isFavoritesActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     />{" "}
//                     <span
//                         className={cn(
//                             isFavoritesActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     >
//                         Favourites
//                     </span>
//                     <span
//                         className={cn(
//                             sidebarCountBase,
//                             isFavoritesActive
//                                 ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
//                                 : "bg-ed-surface-3 text-ed-muted",
//                         )}
//                     >
//                         {favoriteCount}
//                     </span>
//                 </Link>
//                 <Link
//                     href="/dashboard/folders"
//                     className={cn(
//                         sidebarNavItemBase,
//                         isFoldersActive
//                             ? sidebarNavItemActive
//                             : sidebarNavItemInactive,
//                     )}
//                     onClick={onNavigate}
//                 >
//                     <Folder
//                         size={17}
//                         className={cn(
//                             isFoldersActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     />{" "}
//                     <span
//                         className={cn(
//                             isFoldersActive
//                                 ? "text-ed-bg"
//                                 : "text-ed-ink-soft group-hover:text-ed-ink",
//                         )}
//                     >
//                         Folders
//                     </span>
//                     <span
//                         className={cn(
//                             sidebarCountBase,
//                             isFoldersActive
//                                 ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
//                                 : "bg-ed-surface-3 text-ed-muted",
//                         )}
//                     >
//                         {topLevelFoldersCount}
//                     </span>
//                 </Link>
//             </nav>

//             <div className="mt-[23px] min-w-0 max-w-full">
//                 <div className="flex items-center justify-between px-2 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
//                     <Link
//                         href="/dashboard/folders"
//                         className="transition-colors hover:text-ed-ink"
//                         onClick={onNavigate}
//                     >
//                         Folders
//                     </Link>
//                     <button
//                         type="button"
//                         className="inline-flex h-7 items-center gap-[5px] rounded-full border-0 bg-transparent px-2 text-[0.62rem] font-extrabold normal-case tracking-normal text-ed-ink-soft transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-3 hover:text-ed-ink"
//                         aria-label="Create a new folder"
//                         onClick={() => {
//                             closeChildFolderForm();
//                             setFolderDialogOpen(true);
//                         }}
//                     >
//                         <FolderPlus size={16} />
//                         <span>New</span>
//                     </button>
//                 </div>

//                 <div className="mt-[7px] grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-0.5">
//                     {foldersLoading || (isFetching && folders.length === 0)
//                         ? Array.from({ length: 5 }).map((_, i) => (
//                               <Skeleton
//                                   key={i}
//                                   className="flex min-h-[38px] opacity-85 bg-ed-surface-3 items-center gap-2 rounded-[10px] px-[11px] py-2"
//                               >
//                                   <Skeleton className="bg-foreground/40 size-4 shrink-0 rounded-sm" />
//                                   <Skeleton
//                                       className="bg-foreground/40 h-3 rounded"
//                                       style={{
//                                           width: `${70 + (i % 3) * 20}px`,
//                                       }}
//                                   />
//                                   <Skeleton className="bg-foreground/40 ml-auto h-5 w-[11px] rounded-sm" />
//                                   {/* <Skeleton className="bg-foreground/40 size-[27px] rounded-[7px]" /> */}
//                               </Skeleton>
//                           ))
//                         : folderTree.map((folder) => (
//                               <FolderTreeItem
//                                   key={folder.id}
//                                   folder={folder}
//                                   depth={0}
//                                   activeFolderId={activeFolderId}
//                                   notes={notes}
//                                   childAddingId={childAddingId}
//                                   childFolderName={childFolderName}
//                                   childFolderError={childFolderError}
//                                   createPending={createFolder.isPending}
//                                   onNavigate={onNavigate}
//                                   onMove={setMovingFolder}
//                                   onDelete={setDeleteTarget}
//                                   onStartChild={(id) => {
//                                       setChildAddingId(id);
//                                       setChildFolderName("");
//                                       setChildFolderError(null);
//                                   }}
//                                   onCancelChild={closeChildFolderForm}
//                                   onChildNameChange={(value) => {
//                                       setChildFolderName(value);
//                                       setChildFolderError(null);
//                                   }}
//                                   onChildSubmit={handleCreateChildFolder}
//                               />
//                           ))}
//                     {orderedFolders.length === 0 &&
//                         !foldersLoading &&
//                         !isFetching && (
//                             <p className="mx-2 mb-0 mt-2 text-[0.7rem] leading-[1.5] text-ed-muted">
//                                 No shelves yet. Make one for your next subject.
//                             </p>
//                         )}
//                 </div>
//             </div>

//             <div className="mt-auto w-full min-w-0 max-w-full border-t border-ed-line pt-[13px]">
//                 <div className="grid grid-cols-2 gap-[7px]">
//                     <EditorialThemeToggle showLabel />
//                     <AppearanceMenu />
//                 </div>
//                 <div className="mt-[10px] flex items-center gap-[9px] rounded-xl px-1 pb-0.5 pt-2">
//                     <span
//                         className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-full bg-ed-primary text-[0.66rem] font-extrabold tracking-[0.02em] text-ed-on-primary"
//                         aria-hidden="true"
//                     >
//                         {getInitials(session?.user?.name)}
//                     </span>
//                     <span className="flex min-w-0 flex-1 flex-col leading-[1.3]">
//                         <strong className="truncate text-[0.73rem] font-extrabold">
//                             {session?.user?.name ?? "Student"}
//                         </strong>
//                         <small className="truncate text-[0.6rem] text-ed-muted">
//                             {session?.user?.email ?? "Signed in with Google"}
//                         </small>
//                     </span>
//                     <button
//                         type="button"
//                         className={cn(
//                             iconBtnBase,
//                             "enabled:hover:bg-ed-danger-soft enabled:hover:text-ed-danger",
//                         )}
//                         onClick={handleLogout}
//                         aria-label="Log out"
//                         title="Log out"
//                     >
//                         <LogOut size={17} />
//                     </button>
//                 </div>
//             </div>

//             <ConfirmDialog
//                 open={Boolean(deleteTarget)}
//                 onOpenChange={(open) => !open && setDeleteTarget(null)}
//                 title={
//                     deleteTarget
//                         ? `Delete "${deleteTarget.name}"?`
//                         : "Delete folder?"
//                 }
//                 description={
//                     deleteTarget
//                         ? deleteTargetChildren > 0
//                             ? `This folder still contains ${deleteTargetChildren} child folder${
//                                   deleteTargetChildren === 1 ? "" : "s"
//                               }. Move or delete ${deleteTargetChildren === 1 ? "it" : "them"} before deleting the folder.`
//                             : deleteTargetCount > 0
//                               ? `This folder still contains ${deleteTargetCount} note${
//                                     deleteTargetCount === 1 ? "" : "s"
//                                 }. Move or delete ${
//                                     deleteTargetCount === 1 ? "it" : "them"
//                                 } before deleting the folder.`
//                               : `The empty folder "${deleteTarget.name}" will be removed. This action cannot be undone.`
//                         : ""
//                 }
//                 confirmLabel="Delete folder"
//                 loading={deletingFolder}
//                 onConfirm={confirmFolderDelete}
//             />
//             <FolderDialog
//                 key={`create-root-${folderDialogOpen ? "open" : "closed"}`}
//                 mode="create"
//                 open={folderDialogOpen}
//                 onOpenChange={setFolderDialogOpen}
//                 initialParentId={null}
//             />
//             <FolderDialog
//                 key={`move-${movingFolder?.id ?? "none"}-${movingFolder ? "open" : "closed"}`}
//                 mode="move"
//                 open={Boolean(movingFolder)}
//                 onOpenChange={(open) => !open && setMovingFolder(null)}
//                 folder={movingFolder}
//             />
//         </div>
//     );
// }

// interface FolderTreeItemProps {
//     folder: FolderTreeNode;
//     depth: number;
//     activeFolderId: string | null;
//     notes: ReturnType<typeof useGetAllNotes>["data"];
//     childAddingId: string | null;
//     childFolderName: string;
//     childFolderError: string | null;
//     createPending: boolean;
//     onNavigate?: () => void;
//     onMove: (folder: FolderOption) => void;
//     onDelete: (folder: FolderOption) => void;
//     onStartChild: (folderId: string) => void;
//     onCancelChild: () => void;
//     onChildNameChange: (value: string) => void;
//     onChildSubmit: (
//         event: FormEvent<HTMLFormElement>,
//         parentId: string,
//     ) => Promise<void>;
// }

// function FolderTreeItem({
//     folder,
//     depth,
//     activeFolderId,
//     notes,
//     childAddingId,
//     childFolderName,
//     childFolderError,
//     createPending,
//     onNavigate,
//     onMove,
//     onDelete,
//     onStartChild,
//     onCancelChild,
//     onChildNameChange,
//     onChildSubmit,
// }: FolderTreeItemProps) {
//     const active = activeFolderId === folder.id;
//     const count = (notes ?? []).filter(
//         (note) => note.folderId === folder.id,
//     ).length;
//     const isAddingChild = childAddingId === folder.id;
//     const hasChildren = folder.children.length > 0;
//     const [open, setOpen] = useState(true);

//     return (
//         <Collapsible
//             open={open}
//             onOpenChange={(nextOpen) => {
//                 setOpen(nextOpen);
//                 if (!nextOpen && isAddingChild) onCancelChild();
//             }}
//             className="min-w-0"
//         >
//             <div
//                 className={cn(
//                     "group flex min-h-[38px] min-w-0 max-w-full items-center rounded-[10px] transition-[background-color] duration-150 ease-[ease]",
//                     active
//                         ? "[background-color:color-mix(in_srgb,var(--primary)_11%,var(--surface-2))]"
//                         : "hover:bg-ed-surface-3 focus-within:bg-ed-surface-3",
//                 )}
//             >
//                 {hasChildren ? (
//                     <CollapsibleTrigger asChild>
//                         <button
//                             type="button"
//                             className="ml-[4px] inline-flex size-6 shrink-0 items-center justify-center rounded-[7px] border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-2 hover:text-ed-ink focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_18%,transparent)]"
//                             aria-label={`${open ? "Collapse" : "Expand"} ${folder.name}`}
//                             title={open ? "Collapse folder" : "Expand folder"}
//                         >
//                             <ChevronRight
//                                 size={14}
//                                 aria-hidden="true"
//                                 className={cn(
//                                     "transition-transform duration-150 ease-[ease]",
//                                     open && "rotate-90",
//                                 )}
//                             />
//                         </button>
//                     </CollapsibleTrigger>
//                 ) : (
//                     <span
//                         className="ml-[4px] size-6 shrink-0"
//                         aria-hidden="true"
//                     />
//                 )}
//                 <Link
//                     href={`/dashboard/folders/${folder.id}`}
//                     className={cn(
//                         "flex min-w-0 flex-1 items-center gap-[8px] py-2 pl-[2px] pr-[4px] text-[0.75rem]",
//                         active
//                             ? "font-extrabold text-ed-ink"
//                             : "font-[650] text-ed-ink-soft",
//                     )}
//                     onClick={onNavigate}
//                 >
//                     <Folder
//                         size={15}
//                         className={cn(
//                             "shrink-0",
//                             active ? "text-ed-primary" : "text-ed-mustard",
//                         )}
//                     />
//                     <span
//                         className={cn(
//                             "truncate",
//                             active ? "text-ed-ink" : "text-ed-ink-soft",
//                         )}
//                     >
//                         {folder.name}
//                     </span>
//                     <span className="ml-auto inline-flex h-5 min-w-[21px] items-center justify-center rounded-full bg-transparent px-[5px] text-[0.62rem] font-extrabold tabular-nums text-ed-muted">
//                         {count}
//                     </span>
//                 </Link>
//                 <DropdownMenu>
//                     <DropdownMenuTrigger asChild>
//                         <button
//                             type="button"
//                             className="mr-[4px] inline-flex size-[28px] shrink-0 items-center justify-center rounded-[8px] border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-2 hover:text-ed-ink focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_18%,transparent)] data-[state=open]:bg-ed-surface-2 data-[state=open]:text-ed-ink"
//                             aria-label={`Folder actions for ${folder.name}`}
//                             title="Folder actions"
//                         >
//                             <EllipsisVertical
//                                 size={16}
//                                 aria-hidden="true"
//                             />
//                         </button>
//                     </DropdownMenuTrigger>
//                     <DropdownMenuContent
//                         side="bottom"
//                         align="end"
//                         sideOffset={5}
//                         collisionPadding={8}
//                         className="z-[100] w-[184px] min-w-[184px] rounded-[13px] border border-ed-line bg-ed-surface-2 p-[6px] text-ed-ink shadow-[0_18px_42px_-22px_color-mix(in_srgb,var(--ink)_55%,transparent)]"
//                     >
//                         <DropdownMenuItem
//                             className={folderMenuItemClass}
//                             onSelect={() => {
//                                 if (isAddingChild) {
//                                     onCancelChild();
//                                     return;
//                                 }
//                                 setOpen(true);
//                                 onStartChild(folder.id);
//                             }}
//                         >
//                             {isAddingChild ? (
//                                 <X
//                                     size={14}
//                                     aria-hidden="true"
//                                 />
//                             ) : (
//                                 <FolderPlus
//                                     size={14}
//                                     aria-hidden="true"
//                                 />
//                             )}
//                             {isAddingChild
//                                 ? "Cancel subfolder"
//                                 : "Add subfolder"}
//                         </DropdownMenuItem>
//                         <DropdownMenuItem
//                             className={folderMenuItemClass}
//                             onSelect={() => onMove(folder)}
//                         >
//                             <FolderInput
//                                 size={14}
//                                 aria-hidden="true"
//                             />
//                             Move folder
//                         </DropdownMenuItem>
//                         <DropdownMenuSeparator className="my-[5px] bg-ed-line" />
//                         <DropdownMenuItem
//                             variant="destructive"
//                             className={folderDangerMenuItemClass}
//                             onSelect={() => onDelete(folder)}
//                         >
//                             <Trash2
//                                 size={14}
//                                 aria-hidden="true"
//                             />
//                             Delete folder
//                         </DropdownMenuItem>
//                     </DropdownMenuContent>
//                 </DropdownMenu>
//             </div>

//             <CollapsibleContent>
//                 {isAddingChild && (
//                     <form
//                         className="mx-[3px] my-1 rounded-xl border border-ed-line bg-ed-surface-2 p-[9px] animate-[rise-in_180ms_ease-out]"
//                         style={{ marginLeft: depth < 5 ? 22 : 3 }}
//                         onSubmit={(event) => onChildSubmit(event, folder.id)}
//                     >
//                         <div className="flex h-[36px] items-center gap-[7px] rounded-[9px] border border-ed-line-strong bg-ed-surface pl-[9px] text-ed-muted focus-within:border-ed-focus focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_14%,transparent)]">
//                             <Folder
//                                 size={14}
//                                 aria-hidden="true"
//                             />
//                             <input
//                                 className="min-w-0 flex-1 border-0 bg-transparent text-[0.74rem] font-[650] text-ed-ink outline-none"
//                                 value={childFolderName}
//                                 onChange={(event) =>
//                                     onChildNameChange(event.target.value)
//                                 }
//                                 onKeyDown={(event) => {
//                                     if (event.key === "Escape") {
//                                         event.preventDefault();
//                                         event.stopPropagation();
//                                         onCancelChild();
//                                     }
//                                 }}
//                                 placeholder="Child folder name"
//                                 aria-label={`New folder inside ${folder.name}`}
//                                 aria-invalid={Boolean(childFolderError)}
//                                 aria-describedby={
//                                     childFolderError
//                                         ? `folder-child-error-${folder.id}`
//                                         : undefined
//                                 }
//                                 maxLength={36}
//                                 autoFocus
//                                 disabled={createPending}
//                             />
//                             <button
//                                 type="submit"
//                                 className="h-full rounded-r-lg border-0 bg-ed-ink px-[10px] text-[0.64rem] font-extrabold text-ed-bg disabled:opacity-40"
//                                 disabled={
//                                     createPending || !childFolderName.trim()
//                                 }
//                                 aria-label="Save child folder"
//                             >
//                                 {createPending ? (
//                                     <span
//                                         className={spinnerClass}
//                                         aria-hidden="true"
//                                     />
//                                 ) : (
//                                     "Save"
//                                 )}
//                             </button>
//                         </div>
//                         {childFolderError && (
//                             <p
//                                 id={`folder-child-error-${folder.id}`}
//                                 className="mx-0.5 mb-0 mt-[6px] text-[0.67rem] font-[650] text-ed-danger"
//                                 role="alert"
//                             >
//                                 {childFolderError}
//                             </p>
//                         )}
//                     </form>
//                 )}

//                 {hasChildren && (
//                     <div
//                         className={cn(
//                             "grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-0.5",
//                             depth < 5 &&
//                                 "ml-[16px] border-l border-ed-line pl-[6px]",
//                         )}
//                     >
//                         {folder.children.map((child) => (
//                             <FolderTreeItem
//                                 key={child.id}
//                                 folder={child}
//                                 depth={depth + 1}
//                                 activeFolderId={activeFolderId}
//                                 notes={notes}
//                                 childAddingId={childAddingId}
//                                 childFolderName={childFolderName}
//                                 childFolderError={childFolderError}
//                                 createPending={createPending}
//                                 onNavigate={onNavigate}
//                                 onMove={onMove}
//                                 onDelete={onDelete}
//                                 onStartChild={onStartChild}
//                                 onCancelChild={onCancelChild}
//                                 onChildNameChange={onChildNameChange}
//                                 onChildSubmit={onChildSubmit}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </CollapsibleContent>
//         </Collapsible>
//     );
// }

// export function DashboardShell({ children }: { children: React.ReactNode }) {
//     const pathname = usePathname();
//     const [mobileOpen, setMobileOpen] = useState(false);
//     const isSearchOpen = useDashboardStore((state) => state.isSearchOpen);
//     const setIsSearchOpen = useDashboardStore((state) => state.setIsSearchOpen);
//     const setIsCreateModalOpen = useDashboardStore(
//         (state) => state.setIsCreateModalOpen,
//     );

//     useEffect(() => {
//         const handleKeyDown = (event: globalThis.KeyboardEvent) => {
//             if (event.defaultPrevented) return;
//             if (
//                 !(event.ctrlKey || event.metaKey) ||
//                 event.altKey ||
//                 event.shiftKey
//             ) {
//                 return;
//             }
//             if (event.key.toLowerCase() !== "k") return;

//             event.preventDefault();

//             if (isSearchOpen) {
//                 setIsSearchOpen(false);
//                 return;
//             }

//             if (mobileOpen) {
//                 setMobileOpen(false);
//                 window.setTimeout(() => setIsSearchOpen(true), 0);
//                 return;
//             }

//             setIsSearchOpen(true);
//         };

//         window.addEventListener("keydown", handleKeyDown);
//         return () => window.removeEventListener("keydown", handleKeyDown);
//     }, [isSearchOpen, mobileOpen, setIsSearchOpen]);

//     return (
//         <EditorialWorld>
//             <div className="flex h-[100dvh] min-h-0 overflow-hidden bg-ed-bg max-[980px]:block max-[980px]:h-auto max-[980px]:min-h-[100dvh] max-[980px]:overflow-visible">
//                 <aside className="sticky top-0 h-[100dvh] w-[278px] flex-[0_0_278px] overflow-hidden border-r border-ed-line bg-ed-surface max-[980px]:hidden">
//                     <SidebarContent key={pathname} />
//                 </aside>

//                 <div className="sticky top-0 z-40 hidden h-16 items-center justify-between border-b border-ed-line [background-color:color-mix(in_srgb,var(--bg)_96%,transparent)] px-[15px] max-[980px]:flex">
//                     <button
//                         type="button"
//                         className={cn(
//                             iconBtnBase,
//                             "border border-ed-line bg-ed-surface-2",
//                         )}
//                         aria-label="Open sidebar"
//                         onClick={() => setMobileOpen(true)}
//                     >
//                         <Menu size={19} />
//                     </button>
//                     <Logo href="/dashboard" />
//                     <button
//                         type="button"
//                         className={cn(
//                             iconBtnBase,
//                             "border border-ed-line bg-ed-surface-2",
//                         )}
//                         aria-label="Create a new note"
//                         onClick={() => setIsCreateModalOpen(true)}
//                     >
//                         <Plus size={19} />
//                     </button>
//                 </div>

//                 <Dialog.Root
//                     open={mobileOpen}
//                     onOpenChange={setMobileOpen}
//                 >
//                     <Dialog.Portal>
//                         <EditorialWorld className="bg-transparent">
//                             <Dialog.Overlay className="fixed inset-0 z-[70] [background-color:color-mix(in_srgb,#15120e_58%,transparent)] animate-[overlay-in_180ms_ease-out]" />
//                             <Dialog.Content className="fixed bottom-0 left-0 top-0 z-[71] w-[min(326px,89vw)] border-r border-ed-line bg-ed-surface shadow-[22px_0_60px_-36px_rgba(20,15,9,0.55)] outline-none animate-[drawer-in_240ms_cubic-bezier(0.2,0.8,0.2,1)]">
//                                 <Dialog.Title className="sr-only">
//                                     Notes navigation
//                                 </Dialog.Title>
//                                 <Dialog.Description className="sr-only">
//                                     Search, create, and navigate between your
//                                     notes and folders.
//                                 </Dialog.Description>
//                                 <SidebarContent
//                                     key={`mobile-${pathname}`}
//                                     mobile
//                                     onNavigate={() => setMobileOpen(false)}
//                                 />
//                             </Dialog.Content>
//                         </EditorialWorld>
//                     </Dialog.Portal>
//                 </Dialog.Root>

//                 <main className="flex h-full min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-gutter:stable] max-[980px]:h-auto max-[980px]:overflow-visible">
//                     <div className="min-w-0 flex-[1_0_auto] max-[980px]:flex-[0_0_auto]">
//                         {children}
//                     </div>
//                     {/* <SiteFooter /> */}
//                 </main>
//                 <CreateNoteDialog />
//                 <SearchDialog />
//             </div>
//         </EditorialWorld>
//     );
// }

"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { signOut, useSession } from "next-auth/react";
import {
    ChevronRight,
    EllipsisVertical,
    Folder,
    FolderInput,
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
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AppearanceMenu } from "./AppearanceMenu";
import { ConfirmDialog } from "./ConfirmDialog";
import { CreateNoteDialog } from "./CreateNoteDialog";
import { FolderDialog } from "./FolderDialog";
import { EditorialThemeToggle } from "./EditorialThemeToggle";
import { EditorialWorld } from "./EditorialWorld";
import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { SiteFooter } from "./SiteFooter";
import {
    buildFolderTree,
    getDescendantIds,
    getErrorMessage,
    sortFolders,
    type FolderTreeNode,
} from "./utils";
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

const folderMenuItemClass =
    "min-h-[38px] gap-[9px] rounded-[9px] px-[9px] text-[0.72rem] font-[700] text-ed-ink-soft focus:bg-ed-surface-3 focus:text-ed-ink";

const folderDangerMenuItemClass = cn(
    folderMenuItemClass,
    "data-[variant=destructive]:text-ed-danger data-[variant=destructive]:focus:bg-ed-danger-soft data-[variant=destructive]:focus:text-ed-danger",
);

interface SidebarContentProps {
    onNavigate?: () => void;
    mobile?: boolean;
}

function SidebarContent({ onNavigate, mobile = false }: SidebarContentProps) {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session } = useSession();
    const { data: notes = [] } = useGetAllNotes();
    const {
        data: folders = [],
        isLoading: foldersLoading,
        isFetching,
    } = useGetAllFolders();
    const createFolder = useCreateFolder();
    const deleteFolder = useDeleteFolder();

    const setIsSearchOpen = useDashboardStore((state) => state.setIsSearchOpen);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );
    const [childAddingId, setChildAddingId] = useState<string | null>(null);
    const [childFolderName, setChildFolderName] = useState("");
    const [childFolderError, setChildFolderError] = useState<string | null>(
        null,
    );
    const [deleteTarget, setDeleteTarget] = useState<FolderOption | null>(null);
    const [deletingFolder, setDeletingFolder] = useState(false);
    const [folderDialogOpen, setFolderDialogOpen] = useState(false);
    const [movingFolder, setMovingFolder] = useState<FolderOption | null>(null);

    const openSearch = () => {
        if (mobile) {
            onNavigate?.();
            window.setTimeout(() => setIsSearchOpen(true), 0);
            return;
        }
        setIsSearchOpen(true);
    };

    const orderedFolders = sortFolders(folders);
    const folderTree = buildFolderTree(folders);
    const topLevelFoldersCount = folders.filter((f) => !f.parentId).length;
    const favoriteCount = notes.filter((note) => note.isFavorite).length;
    const isFavoritesActive =
        pathname === "/dashboard/favorites" ||
        pathname === "/dashboard/favourite";
    const isAllNotesActive = pathname === "/dashboard/notes";
    const isFoldersActive = pathname === "/dashboard/folders";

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

    const closeChildFolderForm = () => {
        setChildAddingId(null);
        setChildFolderName("");
        setChildFolderError(null);
    };

    const handleCreateChildFolder = async (
        event: FormEvent<HTMLFormElement>,
        parentId: string,
    ) => {
        event.preventDefault();
        const name = childFolderName.trim();
        if (!name || createFolder.isPending) return;
        setChildFolderError(null);
        try {
            await createFolder.mutateAsync({ name, parentId });
            closeChildFolderForm();
        } catch (error) {
            setChildFolderError(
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
            const deletedIds = new Set([
                deletedId,
                ...getDescendantIds(folders, deletedId),
            ]);
            await deleteFolder.mutateAsync(deletedId);
            // Drop any saved collapse state for the deleted folder
            const store = useDashboardStore.getState();
            deletedIds.forEach((folderId) => store.setFolderOpen(folderId, true));
            setDeleteTarget(null);
            toast.success(`Folder "${deletedName}" deleted`);
            if (activeFolderId && deletedIds.has(activeFolderId)) {
                onNavigate?.();
                router.push("/dashboard/folders");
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

    const deleteTargetDescendantIds = deleteTarget
        ? getDescendantIds(folders, deleteTarget.id)
        : new Set<string>();
    const deleteTargetCount = deleteTarget
        ? notes.filter(
              (note) =>
                  note.folderId === deleteTarget.id ||
                  deleteTargetDescendantIds.has(note.folderId),
          ).length
        : 0;
    const deleteTargetChildren = deleteTargetDescendantIds.size;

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

            <div className="flex gap-2">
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
                <button
                    onClick={openSearch}
                    aria-label="Search notes (Ctrl+K)"
                    aria-haspopup="dialog"
                    title="Search (ctrl + k)"
                    className="p-2 grid place-items-center rounded-full aspect-square mt-[19px] hover:border hover:border-ed-line bg-ed-surface-2"
                >
                    <Search
                        size={16}
                        aria-hidden="true"
                    />
                </button>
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
                <Link
                    href="/dashboard/folders"
                    className={cn(
                        sidebarNavItemBase,
                        isFoldersActive
                            ? sidebarNavItemActive
                            : sidebarNavItemInactive,
                    )}
                    onClick={onNavigate}
                >
                    <Folder
                        size={17}
                        className={cn(
                            isFoldersActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    />{" "}
                    <span
                        className={cn(
                            isFoldersActive
                                ? "text-ed-bg"
                                : "text-ed-ink-soft group-hover:text-ed-ink",
                        )}
                    >
                        Folders
                    </span>
                    <span
                        className={cn(
                            sidebarCountBase,
                            isFoldersActive
                                ? "[background-color:color-mix(in_srgb,var(--bg)_18%,transparent)] text-ed-bg"
                                : "bg-ed-surface-3 text-ed-muted",
                        )}
                    >
                        {topLevelFoldersCount}
                    </span>
                </Link>
            </nav>

            <div className="mt-[23px] min-w-0 max-w-full">
                <div className="flex items-center justify-between px-2 text-[0.6rem] font-extrabold uppercase tracking-[0.1em] text-ed-muted">
                    <Link
                        href="/dashboard/folders"
                        className="transition-colors hover:text-ed-ink"
                        onClick={onNavigate}
                    >
                        Folders
                    </Link>
                    <button
                        type="button"
                        className="inline-flex h-7 items-center gap-[5px] rounded-full border-0 bg-transparent px-2 text-[0.62rem] font-extrabold normal-case tracking-normal text-ed-ink-soft transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-3 hover:text-ed-ink"
                        aria-label="Create a new folder"
                        onClick={() => {
                            closeChildFolderForm();
                            setFolderDialogOpen(true);
                        }}
                    >
                        <FolderPlus size={16} />
                        <span>New</span>
                    </button>
                </div>

                <div className="mt-[7px] grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-0.5">
                    {foldersLoading || (isFetching && folders.length === 0)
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
                        : folderTree.map((folder) => (
                              <FolderTreeItem
                                  key={folder.id}
                                  folder={folder}
                                  depth={0}
                                  activeFolderId={activeFolderId}
                                  notes={notes}
                                  childAddingId={childAddingId}
                                  childFolderName={childFolderName}
                                  childFolderError={childFolderError}
                                  createPending={createFolder.isPending}
                                  onNavigate={onNavigate}
                                  onMove={setMovingFolder}
                                  onDelete={setDeleteTarget}
                                  onStartChild={(id) => {
                                      setChildAddingId(id);
                                      setChildFolderName("");
                                      setChildFolderError(null);
                                  }}
                                  onCancelChild={closeChildFolderForm}
                                  onChildNameChange={(value) => {
                                      setChildFolderName(value);
                                      setChildFolderError(null);
                                  }}
                                  onChildSubmit={handleCreateChildFolder}
                              />
                          ))}
                    {orderedFolders.length === 0 &&
                        !foldersLoading &&
                        !isFetching && (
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
                        ? deleteTargetCount > 0 || deleteTargetChildren > 0
                            ? `This folder contains ${
                                  deleteTargetCount > 0
                                      ? `${deleteTargetCount} note${
                                            deleteTargetCount === 1 ? "" : "s"
                                        }`
                                      : ""
                              }${
                                  deleteTargetCount > 0 &&
                                  deleteTargetChildren > 0
                                      ? " and "
                                      : ""
                              }${
                                  deleteTargetChildren > 0
                                      ? `${deleteTargetChildren} subfolder${
                                            deleteTargetChildren === 1 ? "" : "s"
                                        }`
                                      : ""
                              }. Deleting it will permanently remove everything inside. This action cannot be undone.`
                            : `The empty folder "${deleteTarget.name}" will be removed. This action cannot be undone.`
                        : ""
                }
                confirmLabel="Delete folder"
                loading={deletingFolder}
                onConfirm={confirmFolderDelete}
            />
            <FolderDialog
                key={`create-root-${folderDialogOpen ? "open" : "closed"}`}
                mode="create"
                open={folderDialogOpen}
                onOpenChange={setFolderDialogOpen}
                initialParentId={null}
            />
            <FolderDialog
                key={`move-${movingFolder?.id ?? "none"}-${movingFolder ? "open" : "closed"}`}
                mode="move"
                open={Boolean(movingFolder)}
                onOpenChange={(open) => !open && setMovingFolder(null)}
                folder={movingFolder}
            />
        </div>
    );
}

interface FolderTreeItemProps {
    folder: FolderTreeNode;
    depth: number;
    activeFolderId: string | null;
    notes: ReturnType<typeof useGetAllNotes>["data"];
    childAddingId: string | null;
    childFolderName: string;
    childFolderError: string | null;
    createPending: boolean;
    onNavigate?: () => void;
    onMove: (folder: FolderOption) => void;
    onDelete: (folder: FolderOption) => void;
    onStartChild: (folderId: string) => void;
    onCancelChild: () => void;
    onChildNameChange: (value: string) => void;
    onChildSubmit: (
        event: FormEvent<HTMLFormElement>,
        parentId: string,
    ) => Promise<void>;
}

function FolderTreeItem({
    folder,
    depth,
    activeFolderId,
    notes,
    childAddingId,
    childFolderName,
    childFolderError,
    createPending,
    onNavigate,
    onMove,
    onDelete,
    onStartChild,
    onCancelChild,
    onChildNameChange,
    onChildSubmit,
}: FolderTreeItemProps) {
    const active = activeFolderId === folder.id;
    const count = (notes ?? []).filter(
        (note) => note.folderId === folder.id,
    ).length;
    const isAddingChild = childAddingId === folder.id;
    const hasChildren = folder.children.length > 0;
    const open = useDashboardStore((state) => !state.collapsedFolders[folder.id]);
    const setFolderOpen = useDashboardStore((state) => state.setFolderOpen);

    return (
        <Collapsible
            open={open}
            onOpenChange={(nextOpen) => {
                setFolderOpen(folder.id, nextOpen);
                if (!nextOpen && isAddingChild) onCancelChild();
            }}
            className="min-w-0"
        >
            <div
                className={cn(
                    "group flex min-h-[38px] min-w-0 max-w-full items-center rounded-[10px] transition-[background-color] duration-150 ease-[ease]",
                    active
                        ? "[background-color:color-mix(in_srgb,var(--primary)_11%,var(--surface-2))]"
                        : "hover:bg-ed-surface-3 focus-within:bg-ed-surface-3",
                )}
            >
                {hasChildren ? (
                    <CollapsibleTrigger asChild>
                        <button
                            type="button"
                            className="ml-[4px] inline-flex size-6 shrink-0 items-center justify-center rounded-[7px] border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-2 hover:text-ed-ink focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_18%,transparent)]"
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
                        className="ml-[4px] size-6 shrink-0"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={`/dashboard/folders/${folder.id}`}
                    className={cn(
                        "flex min-w-0 flex-1 items-center gap-[8px] py-2 pl-[2px] pr-[4px] text-[0.75rem]",
                        active
                            ? "font-extrabold text-ed-ink"
                            : "font-[650] text-ed-ink-soft",
                    )}
                    onClick={onNavigate}
                >
                    <Folder
                        size={15}
                        className={cn(
                            "shrink-0",
                            active ? "text-ed-primary" : "text-ed-mustard",
                        )}
                    />
                    <span
                        className={cn(
                            "truncate",
                            active ? "text-ed-ink" : "text-ed-ink-soft",
                        )}
                    >
                        {folder.name}
                    </span>
                    <span className="ml-auto inline-flex h-5 min-w-[21px] items-center justify-center rounded-full bg-transparent px-[5px] text-[0.62rem] font-extrabold tabular-nums text-ed-muted">
                        {count}
                    </span>
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button
                            type="button"
                            className="mr-[4px] inline-flex size-[28px] shrink-0 items-center justify-center rounded-[8px] border-0 bg-transparent text-ed-muted transition-[background-color,color] duration-150 ease-[ease] hover:bg-ed-surface-2 hover:text-ed-ink focus-visible:outline-none focus-visible:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_18%,transparent)] data-[state=open]:bg-ed-surface-2 data-[state=open]:text-ed-ink"
                            aria-label={`Folder actions for ${folder.name}`}
                            title="Folder actions"
                        >
                            <EllipsisVertical
                                size={16}
                                aria-hidden="true"
                            />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        side="bottom"
                        align="end"
                        sideOffset={5}
                        collisionPadding={8}
                        className="z-[100] w-[184px] min-w-[184px] rounded-[13px] border border-ed-line bg-ed-surface-2 p-[6px] text-ed-ink shadow-[0_18px_42px_-22px_color-mix(in_srgb,var(--ink)_55%,transparent)]"
                    >
                        <DropdownMenuItem
                            className={folderMenuItemClass}
                            onSelect={() => {
                                if (isAddingChild) {
                                    onCancelChild();
                                    return;
                                }
                                setFolderOpen(folder.id, true);
                                onStartChild(folder.id);
                            }}
                        >
                            {isAddingChild ? (
                                <X
                                    size={14}
                                    aria-hidden="true"
                                />
                            ) : (
                                <FolderPlus
                                    size={14}
                                    aria-hidden="true"
                                />
                            )}
                            {isAddingChild
                                ? "Cancel subfolder"
                                : "Add subfolder"}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                            className={folderMenuItemClass}
                            onSelect={() => onMove(folder)}
                        >
                            <FolderInput
                                size={14}
                                aria-hidden="true"
                            />
                            Move folder
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="my-[5px] bg-ed-line" />
                        <DropdownMenuItem
                            variant="destructive"
                            className={folderDangerMenuItemClass}
                            onSelect={() => onDelete(folder)}
                        >
                            <Trash2
                                size={14}
                                aria-hidden="true"
                            />
                            Delete folder
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <CollapsibleContent>
                {isAddingChild && (
                    <form
                        className="mx-[3px] my-1 rounded-xl border border-ed-line bg-ed-surface-2 p-[9px] animate-[rise-in_180ms_ease-out]"
                        style={{ marginLeft: depth < 5 ? 22 : 3 }}
                        onSubmit={(event) => onChildSubmit(event, folder.id)}
                    >
                        <div className="flex h-[36px] items-center gap-[7px] rounded-[9px] border border-ed-line-strong bg-ed-surface pl-[9px] text-ed-muted focus-within:border-ed-focus focus-within:shadow-[0_0_0_2px_color-mix(in_srgb,var(--focus)_14%,transparent)]">
                            <Folder
                                size={14}
                                aria-hidden="true"
                            />
                            <input
                                className="min-w-0 flex-1 border-0 bg-transparent text-[0.74rem] font-[650] text-ed-ink outline-none"
                                value={childFolderName}
                                onChange={(event) =>
                                    onChildNameChange(event.target.value)
                                }
                                onKeyDown={(event) => {
                                    if (event.key === "Escape") {
                                        event.preventDefault();
                                        event.stopPropagation();
                                        onCancelChild();
                                    }
                                }}
                                placeholder="Child folder name"
                                aria-label={`New folder inside ${folder.name}`}
                                aria-invalid={Boolean(childFolderError)}
                                aria-describedby={
                                    childFolderError
                                        ? `folder-child-error-${folder.id}`
                                        : undefined
                                }
                                maxLength={36}
                                autoFocus
                                disabled={createPending}
                            />
                            <button
                                type="submit"
                                className="h-full rounded-r-lg border-0 bg-ed-ink px-[10px] text-[0.64rem] font-extrabold text-ed-bg disabled:opacity-40"
                                disabled={
                                    createPending || !childFolderName.trim()
                                }
                                aria-label="Save child folder"
                            >
                                {createPending ? (
                                    <span
                                        className={spinnerClass}
                                        aria-hidden="true"
                                    />
                                ) : (
                                    "Save"
                                )}
                            </button>
                        </div>
                        {childFolderError && (
                            <p
                                id={`folder-child-error-${folder.id}`}
                                className="mx-0.5 mb-0 mt-[6px] text-[0.67rem] font-[650] text-ed-danger"
                                role="alert"
                            >
                                {childFolderError}
                            </p>
                        )}
                    </form>
                )}

                {hasChildren && (
                    <div
                        className={cn(
                            "grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-0.5",
                            depth < 5 &&
                                "ml-[16px] border-l border-ed-line pl-[6px]",
                        )}
                    >
                        {folder.children.map((child) => (
                            <FolderTreeItem
                                key={child.id}
                                folder={child}
                                depth={depth + 1}
                                activeFolderId={activeFolderId}
                                notes={notes}
                                childAddingId={childAddingId}
                                childFolderName={childFolderName}
                                childFolderError={childFolderError}
                                createPending={createPending}
                                onNavigate={onNavigate}
                                onMove={onMove}
                                onDelete={onDelete}
                                onStartChild={onStartChild}
                                onCancelChild={onCancelChild}
                                onChildNameChange={onChildNameChange}
                                onChildSubmit={onChildSubmit}
                            />
                        ))}
                    </div>
                )}
            </CollapsibleContent>
        </Collapsible>
    );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);
    const isSearchOpen = useDashboardStore((state) => state.isSearchOpen);
    const setIsSearchOpen = useDashboardStore((state) => state.setIsSearchOpen);
    const setIsCreateModalOpen = useDashboardStore(
        (state) => state.setIsCreateModalOpen,
    );

    useEffect(() => {
        const handleKeyDown = (event: globalThis.KeyboardEvent) => {
            if (event.defaultPrevented) return;
            if (
                !(event.ctrlKey || event.metaKey) ||
                event.altKey ||
                event.shiftKey
            ) {
                return;
            }
            if (event.key.toLowerCase() !== "k") return;

            event.preventDefault();

            if (isSearchOpen) {
                setIsSearchOpen(false);
                return;
            }

            if (mobileOpen) {
                setMobileOpen(false);
                window.setTimeout(() => setIsSearchOpen(true), 0);
                return;
            }

            setIsSearchOpen(true);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isSearchOpen, mobileOpen, setIsSearchOpen]);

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
                    {/* <SiteFooter /> */}
                </main>
                <CreateNoteDialog />
                <SearchDialog />
            </div>
        </EditorialWorld>
    );
}
