import { DashboardView, NoteLayout, NoteSortKey } from "@/types/misc";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface DashboardStoreType {
    searchQuery: string;
    isSearchOpen: boolean;
    view: DashboardView;
    isCreateModalOpen: boolean;
    sidebarOpen: boolean;
    sort: NoteSortKey;
    layout: NoteLayout;
    /** Only collapsed folders are stored, so every folder is open by default. */
    collapsedFolders: Record<string, true>;

    setSearchQuery: (query: string) => void;
    setIsSearchOpen: (value: boolean) => void;
    setView: (view: DashboardView) => void;
    setIsCreateModalOpen: (value: boolean) => void;
    setSidebarOpen: (value: boolean) => void;
    setSort: (value: NoteSortKey) => void;
    setLayout: (value: NoteLayout) => void;
    setFolderOpen: (folderId: string, open: boolean) => void;
}

export const useDashboardStore = create<DashboardStoreType>()(
    devtools(
        persist(
            (set) => ({
                searchQuery: "",
                isSearchOpen: false,
                view: { kind: "all" },
                isCreateModalOpen: false,
                sidebarOpen: false,
                sort: "updated",
                layout: "grid",
                collapsedFolders: {},

                setSearchQuery: (query) => set({ searchQuery: query }),
                setIsSearchOpen: (value) => set({ isSearchOpen: value }),
                setView: (view) => set({ view: view }),
                setIsCreateModalOpen: (value) =>
                    set({ isCreateModalOpen: value }),
                setSidebarOpen: (value) => set({ sidebarOpen: value }),
                setSort: (value) => set({ sort: value }),
                setLayout: (value) => set({ layout: value }),
                setFolderOpen: (folderId, open) =>
                    set((state) => {
                        const collapsedFolders = { ...state.collapsedFolders };
                        if (open) delete collapsedFolders[folderId];
                        else collapsedFolders[folderId] = true;
                        return { collapsedFolders };
                    }),
            }),
            {
                name: "dashboard-store",
                // Persist only the tree state, not modals or search text
                partialize: (state) => ({
                    collapsedFolders: state.collapsedFolders,
                }),
            },
        ),
    ),
);